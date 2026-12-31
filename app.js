'use strict';
// ---------- data ----------
const KEY = 'napasTrack.v1';
const DEMO_KEY = 'napasTrack.demo', ACCOUNTS_KEY = 'napasTrack.accounts', SESSION_KEY = 'napasTrack.session';
const accounts = () => { try { const a = JSON.parse(localStorage.getItem(ACCOUNTS_KEY)); return Array.isArray(a) ? a : []; } catch { return []; } };
const account = () => { try { const id = localStorage.getItem(SESSION_KEY); return id && accounts().find(a => a.id === id); } catch { return null; } };
const dataKey = () => { const a = account(); return a ? `${KEY}.${a.id}` : KEY; };   // tiap akun punya data sendiri
const root = document.getElementById('root');
let demo = false;      // data contoh disimpan terpisah, hanya selama tab terbuka
let S = null;          // diisi di akhir features.js
let lastTrigger = '';
let timer = null;      // latihan napas
let activeId = null;   // craving yang sedang dibantu

// Merapikan data dari penyimpanan atau berkas cadangan ke bentuk yang dikenal aplikasi.
function clean(o) {
  const day = v => /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(new Date(v)), arr = v => Array.isArray(v) ? v : [], obj = v => v && typeof v === 'object' ? v : {};
  const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', num = (v, lo, hi, d) => Number.isFinite(+v) && v !== '' && v != null ? Math.min(hi, Math.max(lo, +v)) : d;
  const time = (v, d) => /^\d{2}:\d{2}$/.test(v) ? v : d;
  if (!o || typeof o !== 'object' || !day(o.start)) return null;
  const a = obj(o.alert), c = obj(o.consent), s = obj(o.smoke), b = obj(o.buddy), phone = str(b.phone, 15).replace(/\D/g, '');
  return {
    name: str(o.name, 30), age: Object.hasOwn(AGES, o.age) ? o.age : 'muda', reason: str(o.reason, 120), target: TARGETS.includes(+o.target) ? +o.target : 7, start: o.start, large: !!o.large,
    consent: { notes: !!c.notes, place: !!c.place, alert: !!c.alert },
    smoke: { perDay: num(s.perDay, 0, 100, 0), price: num(s.price, 0, 1e6, 0), pack: num(s.pack, 1, 50, 16) }, ready: Object.hasOwn(READY, o.ready) ? o.ready : '',
    plans: Object.fromEntries(TRIGGERS.map(k => [k, str(obj(o.plans)[k], 120).trim()])),
    past: arr(o.past).filter(p => p && day(p.start) && day(p.end)).map(p => ({ start: p.start, end: p.end, days: num(p.days, 0, 36500, 0) })),
    lapses: arr(o.lapses).filter(Number.isFinite), checkins: Object.fromEntries(Object.entries(obj(o.checkins)).filter(([k, v]) => day(k) && ['free', 'lapse'].includes(v))),
    events: arr(o.events).filter(e => e && Number.isFinite(e.t) && ['craving', 'alert'].includes(e.type)).map(e => ({ id: str(e.id, 40).replace(/[^\w-]/g, '') || uid(), type: e.type, t: e.t,
      ...(e.type === 'craving' && { score: num(e.score, 1, 5, 1), trigger: str(e.trigger, 30), place: str(e.place, 30), passed: !!e.passed }), wrong: !!e.wrong, useful: ['ya', 'tidak'].includes(e.useful) ? e.useful : '' })),
    zones: arr(o.zones).filter(z => typeof z === 'string').map(z => z.slice(0, 50)), joined: arr(o.joined).filter(day), acc: str(o.acc, 20),
    buddy: b.dummy && str(b.name, 30) ? { name: str(b.name, 30), dummy: true } : phone ? { name: str(b.name, 30) || 'Napas Buddy', phone } : null,
    alert: { silent: !!a.silent, schedule: !!a.schedule, from: time(a.from, '07:00'), to: time(a.to, '15:00'), gap: num(a.gap, 0, 60, CONFIG.alertGapMinutes), last: num(a.last, 0, Date.now(), 0), lastId: str(a.lastId, 40), count: num(a.count, 0, 1e6, 0), screen: str(a.screen, 120), why: str(a.why, 200), paired: !!a.paired },
  };
}
function load() {
  try { const d = sessionStorage.getItem(DEMO_KEY); demo = !!d; return clean(JSON.parse(d || localStorage.getItem(dataKey()))); } catch { return null; }
}
function save() {
  try { (demo ? sessionStorage : localStorage).setItem(demo ? DEMO_KEY : dataKey(), JSON.stringify(S)); return true; }
  catch { toast('Browser tidak mengizinkan penyimpanan. Catatan akan hilang saat halaman ditutup.'); return false; }
}
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseDay = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const dayDiff = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const fmt = t => new Date(t).toLocaleString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const streak = () => Math.max(0, dayDiff(S.start, dayKey()));
const untilStart = () => Math.max(0, dayDiff(dayKey(), S.start));
const totalFree = () => S.past.reduce((n, p) => n + p.days, 0) + streak();
const bestStreak = () => Math.max(streak(), ...S.past.map(p => p.days));

function recordLapse() {
  const today = dayKey();
  if (streak() > 0) S.past.push({ start: S.start, end: today, days: streak() });
  S.start = today;
  S.checkins[today] = 'lapse';
  S.lapses.push(Date.now());
  save();
}

// Aturan keputusan Napas Alert (JITAI): kirim hanya bila tidak senyap dan jeda cukup.
function inQuiet(now, a) {
  if (a.silent) return true;
  if (!a.schedule) return false;
  const t = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  return a.from <= a.to ? t >= a.from && t < a.to : t >= a.from || t < a.to;
}
function decideAlert(now, a) {
  if (inQuiet(now, a)) return { send: false, why: 'Mode senyap aktif, jadi pesan tidak dikirim.' };
  if (a.last && now - a.last < a.gap * 60000) return { send: false, why: `Pesan terakhir belum lewat ${a.gap} menit, jadi pesan tidak dikirim.` };
  return { send: true, why: 'Pesan dikirim.' };
}

// ---------- bagian tampilan ----------
const brand = href => `<a class="brand" href="${href}"><img src="assets/logo-mark.png" alt=""><span>NAPAS <span>BARU</span></span></a>`;
const chips = (name, items, { sel = '', cls = '', req = false } = {}) => `<div class="chips ${cls}">${items.map(i => {
  const [v, l] = Array.isArray(i) ? i : [i, i];
  return `<label><input type="radio" name="${name}" value="${esc(v)}" ${String(v) === String(sel) ? 'checked' : ''} ${req ? 'required' : ''}><span>${ico(l)}${esc(l)}</span></label>`;
}).join('')}</div>`;
const toggle = (name, title, sub, on) => `<label class="switch"><span><b>${title}</b><small>${sub}</small></span><input type="checkbox" role="switch" name="${name}" ${on ? 'checked' : ''}></label>`;
const consentToggles = c => toggle('notes', 'Catatan craving', 'Untuk grafik jam rawan dan pemicu', c.notes)
  + toggle('place', 'Lokasi', 'Pilihan tempat yang kamu isi sendiri, tanpa GPS', c.place)
  + toggle('alert', 'Napas Alert', 'Kejadian dari simulasi jam tangan', c.alert);
const DISCLAIMER = 'Napas Track adalah pendamping, bukan pengganti terapi medis. Efektivitasnya belum diuji.';

const V = {};

V.mulai = () => `<h1 tabindex="-1">Mulai Napas Track</h1>${say('Halo, aku NaT! Atur sebentar, lalu kita mulai.')}
<form class="stack" data-form="mulai">
  <div class="card stack"><h2>Tentang kamu</h2>
    <label><span class="label">Nama panggilan (boleh dikosongkan)</span><input type="text" name="name" maxlength="30" autocomplete="off" placeholder="Anonim"></label>
    <fieldset><legend>Kelompok usia</legend>${chips('age', Object.entries(AGES), { req: true })}</fieldset>
    <label class="check" id="guardian" hidden><input type="checkbox" name="guardian"><span>Orang tua atau wali tahu dan menyetujui aku memakai Napas Track.</span></label>
    <label><span class="label">Alasan berhenti (boleh dikosongkan)</span><input type="text" name="reason" maxlength="120" autocomplete="off"></label></div>
  <div class="card stack"><h2>Kebiasaan merokok (boleh dikosongkan)</h2>${smokeFields()}</div>
  <div class="card"><h2>Data dan privasi</h2><p class="muted small">Datamu, pilihanmu. Semua izin mati sampai kamu menyalakannya.</p>${consentToggles({})}</div>
  <div class="card stack"><fieldset><legend>Target pertama. Mulai kecil juga hebat!</legend>${chips('target', TARGETS.map(t => [t, t + ' hari']), { sel: 7, cls: 'targets' })}</fieldset>
    <label><span class="label">Tanggal mulai bebas rokok</span><input type="date" name="start" value="${dayKey()}" max="${dayKey(addDays(new Date(), 30))}" required></label></div>
  <p class="small muted">${DISCLAIMER}</p><p class="error" role="alert"></p>
  <button class="btn wide">Simpan dan mulai</button></form>`;

V.checkin = () => `<h1 tabindex="-1">Check-in hari ini</h1>${say('Jawab apa adanya. Di sini tidak ada yang menghakimi.')}
  <button class="btn wide" data-act="free">Aku bebas rokok hari ini</button>
  <button class="btn ghost wide" data-act="lapse">Aku sempat merokok</button><a class="link" href="#/beranda">Nanti saja</a>`;

V.craving = () => `<h1 tabindex="-1">Aku sedang craving</h1>${say('Tarik napas dulu. Seberapa kuat dorongannya?')}
<form class="stack" data-form="craving">
  <fieldset><legend>Kekuatan dorongan, 1 ringan sampai 5 sangat kuat</legend>${chips('score', [1, 2, 3, 4, 5], { cls: 'nums', req: true })}</fieldset>
  <fieldset><legend>Pemicu</legend>${chips('trigger', TRIGGERS)}</fieldset>
  ${S.consent.place ? `<fieldset><legend>Lokasi</legend>${chips('place', PLACES)}</fieldset>` : ''}
  ${S.consent.notes ? '' : '<p class="note">Izin catatan craving mati, jadi jawaban ini tidak disimpan. Bantuan tetap tersedia. <a href="#/pengaturan">Ubah izin</a></p>'}
  <button class="btn wide">${S.consent.notes ? 'Simpan dan lihat bantuan' : 'Lihat bantuan'}</button></form>
  <a class="btn ghost wide" href="#/napas">Langsung napas 2 menit</a>`;

const buddyBlock = strong => S.buddy?.dummy
  ? `<a class="btn ${strong ? 'amber' : 'ghost'} wide" href="#/obrolan/buddy">Hubungi ${esc(S.buddy.name)}</a>`
  : S.buddy
  ? `<a class="btn ${strong ? 'amber' : 'ghost'} wide" target="_blank" rel="noopener" href="https://wa.me/${S.buddy.phone}?text=${encodeURIComponent('Hai, aku lagi craving. Boleh temani ngobrol sebentar?')}">Hubungi ${esc(S.buddy.name)} lewat WhatsApp</a>`
  : `<a class="btn ${strong ? 'amber' : 'ghost'} wide" href="#/komunitas">Atur Napas Buddy</a>`;

V.bantuan = arg => {
  const high = Number(arg) >= CONFIG.highCraving;
  return `<h1 tabindex="-1">Dorongan ini akan lewat</h1>${say(high ? 'Dorongannya kuat, ya. Kamu tidak harus menghadapinya sendirian.' : 'Pilih satu hal kecil untuk dilakukan sekarang.')}
  ${S.reason ? `<p class="note"><b>Alasanmu berhenti:</b> ${esc(S.reason)}</p>` : ''}
  ${planNote()}
  ${high ? buddyBlock(true) : ''}<a class="btn wide" href="#/napas">Napas 2 menit</a>
  <div class="card"><h2>Alihkan sebentar</h2><ul class="list">${DISTRACTIONS.map(x => `<li>${x}</li>`).join('')}</ul></div>
  <a class="btn ghost wide" href="#/belajar">Buka panduan herba</a>${high ? '' : buddyBlock(false)}
  <button class="btn wide" data-act="passed">Dorongannya sudah lewat</button><button class="link" data-act="lapse">Aku sempat merokok</button>`;
};

V.kambuh = () => `<h1 tabindex="-1">Kamu tidak kembali dari nol</h1>${say('Satu kejadian tidak menghapus usahamu. Hitungan beruntun mulai lagi, riwayatmu tetap ada.')}
  <div class="card stats" style="grid-template-columns:1fr 1fr"><div><b>${totalFree()}</b>total hari bebas</div><div><b>${bestStreak()}</b>rekor beruntun</div></div>
  <div class="card"><h2>Langkah berikutnya</h2><ul class="list"><li>Jauhkan rokok yang tersisa.</li><li>Ingat situasi tadi. Apa yang bisa disiapkan lain kali?</li><li>Kabari satu orang yang kamu percaya.</li></ul></div>
  ${buddyBlock(true)}<a class="btn ghost wide" href="#/rencana">Perbarui rencana pemicu</a><p class="note">Butuh konselor? Quitline Kemenkes: <a href="tel:08001776565">0-800-177-6565</a>, bebas biaya.</p>
  <a class="btn wide" href="#/beranda">Lanjutkan</a>`;

V.napas = () => `<h1 tabindex="-1">Napas 2 menit</h1><p>Tarik napas 4 detik, lalu embuskan pelan 6 detik. Berhenti bila merasa pusing.</p>
  <div class="breath"><div id="orb"><strong id="phase">Siap?</strong></div></div><p id="left" style="text-align:center">2:00</p>
  <button class="btn wide" data-act="breathe">Mulai</button><a class="link" href="${S ? '#/beranda' : '#/'}">Kembali</a>`;

V.catatan = () => {
  const since = +addDays(new Date(), -6), week = S.events.filter(e => e.t >= since && !e.wrong);
  const slots = [6, 9, 12, 15, 18, 21, 0], cnt = slots.map(() => 0);   // 0 = pukul 00.00–05.59
  week.forEach(e => { const h = new Date(e.t).getHours(); cnt[h < 6 ? 6 : Math.floor((h - 6) / 3)]++; });
  const max = Math.max(...cnt), peak = cnt.indexOf(max), range = ['06.00–09.00', '09.00–12.00', '12.00–15.00', '15.00–18.00', '18.00–21.00', '21.00–24.00', '00.00–06.00'];
  const trig = {}; week.forEach(e => { if (e.trigger) trig[e.trigger] = (trig[e.trigger] || 0) + 1; });
  const top = Object.entries(trig).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return `<h1 tabindex="-1">Catatan 7 hari terakhir</h1>
  ${week.length ? `<section class="card"><h2>Jam rawan</h2><p class="small muted">Jumlah kejadian menurut jam mulai</p><div class="hours" role="img" aria-label="${range.map((r, i) => `${r}: ${cnt[i]}`).join(', ')}">${cnt.map((c, i) => `<div class="${c === max ? 'peak' : ''}">${c || ''}<i style="height:${c / max * 100}px"></i>${pad(slots[i])}</div>`).join('')}</div></section>
  ${top.length ? `<section class="card"><h2>Pemicu teratas</h2>${top.map(([n, c]) => `<div class="bar"><span>${esc(n)}</span><div class="progress"><i style="width:${c / top[0][1] * 100}%"></i></div><b>${c}</b></div>`).join('')}</section>` : ''}
  ${say(week.length < 3 ? 'Polanya akan lebih terlihat setelah beberapa catatan lagi.' : `Dorongan paling sering muncul pukul ${range[peak]}. Siapkan pengalih sebelum jam itu!`)}`
  : say(S.consent.notes ? 'Belum ada catatan minggu ini. Tekan “Aku sedang craving” saat dorongan datang.' : 'Izin catatan craving masih mati. Kamu bisa menyalakannya di Pengaturan.')}
  ${S.events.length ? `<section class="card"><h2>Riwayat</h2><ul class="list">${[...S.events].reverse().slice(0, 30).map(e => `<li class="row between"><div><b>${e.type === 'alert' ? 'Simulasi Napas Alert' : `Craving ${e.score}/5`}</b>${e.passed ? ' · terlewati' : ''}${e.wrong ? ' · salah deteksi' : ''}<br><span class="small muted">${fmt(e.t)}${e.trigger ? ' · ' + esc(e.trigger) : ''}${e.place ? ' · ' + esc(e.place) : ''}</span></div><span>${e.type === 'alert' && !e.wrong ? `<button class="link" data-act="wrong" data-id="${e.id}">Salah deteksi</button>` : ''}<button class="link" data-act="del" data-id="${e.id}">Hapus</button></span></li>`).join('')}</ul></section>` : ''}
  <button class="btn ghost wide" data-act="export">Ekspor ringkasan</button>`;
};

V.belajar = () => `<h1 tabindex="-1">Belajar</h1>
  <section class="stack">${LESSONS.map(l => `<details class="card"><summary>${l.title}</summary><p>${l.body}</p></details>`).join('')}</section>
  <h2>Panduan Napas Herba</h2>
  <p class="warn"><b>Tanpa dibakar.</b> Herba di sini hanya pendamping kenyamanan, belum terbukti membuat orang berhenti merokok, dan tidak menggantikan obat. Tanyakan dulu ke tenaga kesehatan bila kamu di bawah 18 tahun, hamil, menyusui, punya alergi atau penyakit, atau sedang minum obat.</p>
  ${herbGuide()}
  <section class="note"><h2>Bicara dengan konselor</h2><p>Quitline Kemenkes <a href="tel:08001776565">0-800-177-6565</a>, bebas biaya. Jam layanan yang tercantum: Senin–Sabtu, 08.00–16.00 WIB, dan dapat berubah.</p></section>`;

V.alert = () => {
  if (!S.consent.alert) return `<h1 tabindex="-1">Simulasi Napas Alert</h1>${say('Nyalakan izin Napas Alert dulu untuk mencoba simulasinya.')}<a class="btn wide" href="#/pengaturan">Buka Pengaturan</a>`;
  const a = S.alert, last = S.events.find(e => e.id === a.lastId);
  return `<h1 tabindex="-1">Simulasi Napas Alert</h1><p class="warn"><b>Ini simulasi.</b> Tidak ada jam tangan yang tersambung dan tidak ada gestur yang dibaca. Tombol di bawah memperagakan cara sistem mengambil keputusan.</p>
  ${watchStatus()}
  ${alertWatch()}
  <button class="btn wide" data-act="gesture" ${a.paired ? '' : 'hidden'}>Simulasikan gestur tangan ke mulut</button>
  <p id="why" class="note">${esc(a.why || 'Pesan dikirim bila tidak dalam mode senyap dan jeda antarpesan sudah cukup.')}</p>
  ${last && !last.wrong && !last.useful ? `<div class="card stack"><h2>Apakah pesannya membantu?</h2><div class="row"><button class="btn ghost" data-act="useful" data-v="ya">Membantu</button><button class="btn ghost" data-act="useful" data-v="tidak">Kurang membantu</button><button class="btn ghost" data-act="wrong" data-id="${last.id}">Salah deteksi, aku makan atau minum</button></div></div>` : ''}
  <form class="card" data-live="alert"><h2>Aturan pesan</h2>${toggle('silent', 'Mode senyap', 'Tahan semua pesan', a.silent)}${toggle('schedule', 'Senyap terjadwal', 'Misalnya selama jam sekolah', a.schedule)}
    <div class="row"><label style="flex:1"><span class="label">Dari</span><input type="time" name="from" value="${a.from}"></label><label style="flex:1"><span class="label">Sampai</span><input type="time" name="to" value="${a.to}"></label></div>
    <label><span class="label" style="margin-top:12px">Jeda minimal antarpesan</span><select name="gap">${[0, 15, 30, 60].map(g => `<option value="${g}" ${g === a.gap ? 'selected' : ''}>${g ? g + ' menit' : 'Tanpa jeda (untuk demo)'}</option>`).join('')}</select></label></form>`;
};

V.pengaturan = () => `<h1 tabindex="-1">Pengaturan</h1>
  ${accountCard()}
  <form class="card stack" data-form="profil"><h2>Profil dan target</h2>
    <label><span class="label">Nama panggilan</span><input type="text" name="name" maxlength="30" value="${esc(S.name)}" autocomplete="off"></label>
    <label><span class="label">Alasan berhenti</span><input type="text" name="reason" maxlength="120" value="${esc(S.reason)}" autocomplete="off"></label>
    <fieldset><legend>Target</legend>${chips('target', TARGETS.map(t => [t, t + ' hari']), { sel: S.target, cls: 'targets' })}</fieldset><button class="btn">Simpan</button></form>
  <form class="card stack" data-form="smoke"><h2>Kebiasaan merokok sebelumnya</h2>${smokeFields(S.smoke, S.ready)}<button class="btn">Simpan kebiasaan</button></form>
  <form class="card" data-live="consent"><h2>Izin data</h2>${consentToggles(S.consent)}<p class="small muted">Mematikan izin menghentikan pencatatan baru. Catatan lama tetap ada sampai kamu menghapusnya.</p></form>
  <form class="card" data-live="look"><h2>Tampilan</h2>${toggle('large', 'Huruf besar', 'Teks dan tombol lebih besar', S.large)}</form>
  ${backupCard()}
  <details class="card"><summary>Hapus semua catatan craving</summary><p>Riwayat craving dan Napas Alert akan hilang permanen. Hitungan hari tetap ada.</p><button class="btn danger" data-act="wipe-events">Ya, hapus catatan</button></details>
  <details class="card"><summary>Hapus semua data</summary><p>${!demo && account() ? 'Akun, profil' : 'Profil'}, hitungan hari, catatan, dan pendamping akan hilang permanen dari browser ini.</p><button class="btn danger" data-act="wipe">Ya, hapus semuanya</button></details>
  <a href="#/">Tentang NAPAS BARU dan founder</a><p class="small muted">${DISCLAIMER}</p>`;

// ---------- navigasi ----------
const TABS = [['beranda', 'Beranda'], ['catatan', 'Catatan'], ['komunitas', 'Komunitas'], ['belajar', 'Belajar']];
const OPEN = ['', 'mulai', 'napas'];   // dapat dibuka tanpa profil
const TITLES = { mulai: 'Mulai', beranda: 'Beranda', checkin: 'Check-in', craving: 'Craving', bantuan: 'Bantuan', kambuh: 'Mulai lagi', napas: 'Napas 2 menit', catatan: 'Catatan', komunitas: 'Komunitas', belajar: 'Belajar', alert: 'Napas Alert', pengaturan: 'Pengaturan' };

function route() { const [p = '', arg] = location.hash.replace(/^#\/?/, '').split('/'); return [Object.hasOwn(V, p) ? p : '', arg]; }
function render(move = true) {
  clearInterval(timer); timer = null;
  const [p, arg] = route();
  if (!S && !OPEN.includes(p)) return location.replace(account() ? '#/mulai' : '#/daftar');
  if (S && p === 'mulai') return location.replace('#/beranda');
  if (!demo && account() && ['daftar', 'masuk'].includes(p)) return location.replace(S ? '#/beranda' : '#/mulai');
  document.documentElement.classList.toggle('large', !!S?.large);
  document.body.dataset.page = p || 'depan';
  document.title = (TITLES[p] ? TITLES[p] + ' | ' : '') + 'Napas Track';
  root.innerHTML = p === '' ? V['']() : `<header class="app-top">${brand(S ? '#/beranda' : '#/')}${S ? hud() : ''}</header>
    ${demo ? '<div class="demo"><span>Mode demo: data contoh</span><button class="link" data-act="exitDemo">Keluar</button></div>' : ''}
    <main id="main" class="app stack">${V[p](arg)}</main>
    ${S ? `<nav class="tabs" aria-label="Menu utama">${TABS.map(([k, l]) => `<a href="#/${k}" ${k === p ? 'aria-current="page"' : ''}>${ico(k)}${l}</a>`).join('')}</nav>` : ''}`;
  if (move) { scrollTo(0, 0); root.querySelector('h1')?.focus({ preventScroll: true }); }
}
const go = p => { if (location.hash === '#/' + p) render(); else location.hash = '#/' + p; };
let toastTimer;
function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 3500); }

// ---------- aksi ----------
function summary() {
  const ok = S.events.filter(e => !e.wrong);
  return ['RINGKASAN NAPAS TRACK' + (demo ? ' (DATA CONTOH)' : ''), `Dibuat: ${new Date().toLocaleString('id-ID')}`, '', `Hari bebas rokok beruntun: ${streak()}`, `Total hari bebas rokok: ${totalFree()}`, `Rekor beruntun: ${bestStreak()}`, `Target: ${S.target} hari`, `Kambuh tercatat: ${S.lapses.length}`, ...(S.smoke.perDay ? [`Perkiraan batang tidak diisap: ${saved().sticks}`, `Perkiraan uang dihemat: ${rupiah(saved().money)}`] : []), '', 'CATATAN',
    ...(ok.length ? ok.map(e => `${new Date(e.t).toLocaleString('id-ID')} | ${e.type === 'alert' ? 'Simulasi Napas Alert' : `Craving ${e.score}/5`}${e.trigger ? ' | ' + e.trigger : ''}${e.place ? ' | ' + e.place : ''}${e.passed ? ' | terlewati' : ''}`) : ['Belum ada catatan.']), '', DISCLAIMER].join('\r\n');
}
function download(text, name, type) {
  const u = URL.createObjectURL(new Blob([text], { type }));
  Object.assign(document.createElement('a'), { href: u, download: name }).click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
}
function breathe(btn) {
  btn.hidden = true;
  let s = 0; const orb = document.getElementById('orb'), ph = document.getElementById('phase'), left = document.getElementById('left');
  const tick = () => {
    if (s >= 120) {
      clearInterval(timer); timer = null; orb.className = 'out'; ph.textContent = 'Selesai'; left.textContent = 'Bagus. Rasakan napasmu sekarang.';
      btn.hidden = false; btn.textContent = activeId ? 'Dorongannya sudah lewat' : 'Ulangi'; btn.dataset.act = activeId ? 'passed' : 'breathe'; return;
    }
    if (s % 10 === 0) { orb.className = 'in'; ph.textContent = 'Tarik'; }
    if (s % 10 === 4) { orb.className = 'out'; ph.textContent = 'Embuskan'; }
    const r = 120 - s; left.textContent = `${Math.floor(r / 60)}:${pad(r % 60)}`; s++;
  };
  tick(); timer = setInterval(tick, 1000);
}

const ACT = {
  skip() { root.querySelector('h1')?.focus(); },
  goto(el) { document.getElementById(el.dataset.to)?.scrollIntoView({ behavior: 'smooth' }); },
  free() { S.checkins[dayKey()] = 'free'; save(); go('beranda'); celebrate('Hari ini bebas rokok!', 'Check-in tersimpan. NaT bangga sama kamu.'); },
  lapse() { if (untilStart()) { toast('Hari mulaimu belum tiba. Tetap semangat bersiap!'); return go('beranda'); } recordLapse(); activeId = null; go('kambuh'); },
  passed() { const e = S.events.find(x => x.id === activeId); if (e) { e.passed = true; save(); } activeId = null; go('beranda'); celebrate('Kamu melewatinya!', 'Satu dorongan lagi berhasil kamu kalahkan.'); },
  breathe,
  del(el) { S.events = S.events.filter(e => e.id !== el.dataset.id); save(); render(false); toast('Catatan dihapus.'); },
  wrong(el) { const e = S.events.find(x => x.id === el.dataset.id); if (e) e.wrong = true; save(); render(false); toast('Ditandai salah deteksi dan tidak ikut dihitung.'); },
  useful(el) { const e = S.events.find(x => x.id === S.alert.lastId); if (e) e.useful = el.dataset.v; save(); render(false); toast('Terima kasih atas penilaianmu.'); },
  gesture() {
    const a = S.alert, now = new Date(), d = decideAlert(now, a);
    a.why = d.why;
    if (d.send) {
      const m = ALERT_MESSAGES[S.age]; a.count = (a.count || 0) + 1; a.screen = m[a.count % m.length]; a.last = +now; a.lastId = uid(); face = 'pesan';
      S.events.push({ id: a.lastId, type: 'alert', t: +now }); a.why += ' Kejadian masuk ke Catatan.';
    } else face = 'jam';
    save(); render(false);
    if (d.send) { document.getElementById('watch').classList.add('buzz'); navigator.vibrate?.([120, 60, 120]); }
  },
  unbuddy() { S.buddy = null; save(); render(false); },
  unzone(el) { S.zones.splice(+el.dataset.i, 1); save(); render(false); },
  export() { download('\ufeff' + summary(), `ringkasan-napas-track-${dayKey()}.txt`, 'text/plain;charset=utf-8'); },
  'wipe-events'() { S.events = []; S.alert.last = 0; S.alert.lastId = null; S.alert.screen = S.alert.why = ''; save(); render(); toast('Semua catatan dihapus.'); },
  wipe() { if (demo) return ACT.exitDemo(); chats = {}; localStorage.removeItem(dataKey()); removeAccount(); S = null; activeId = null; go(''); toast('Semua data dihapus dari browser ini.'); },
};

const FORM = {
  mulai(f, form) {
    const err = form.querySelector('.error');
    if (f.age === 'remaja' && !f.guardian) { err.textContent = 'Untuk usia di bawah 18 tahun, diperlukan persetujuan orang tua atau wali.'; return; }
    S = clean({ smoke: f, ready: f.ready, name: f.name.trim(), age: f.age, reason: f.reason.trim(), target: +f.target, start: f.start, large: f.age === 'dewasa',
      consent: { notes: !!f.notes, place: !!f.place, alert: !!f.alert }, past: [], lapses: [], checkins: {}, events: [], zones: [], buddy: null,
      alert: { silent: false, schedule: f.age === 'remaja', from: '07:00', to: '15:00', gap: CONFIG.alertGapMinutes, last: 0 } });
    save(); go('beranda');
  },
  craving(f) {
    activeId = null; lastTrigger = f.trigger || '';
    if (S.consent.notes) { activeId = uid(); S.events.push({ id: activeId, type: 'craving', t: Date.now(), score: +f.score, trigger: f.trigger || '', place: S.consent.place ? f.place || '' : '' }); save(); }
    go('bantuan/' + f.score);
  },
  buddy(f, form) {
    let p = f.phone.replace(/\D/g, ''); if (p.startsWith('0')) p = '62' + p.slice(1); else if (p.startsWith('8')) p = '62' + p;
    if (p.length < 10 || p.length > 15) { form.querySelector('.error').textContent = 'Periksa lagi nomor WhatsApp-nya.'; return; }
    S.buddy = { name: f.name.trim() || 'Napas Buddy', phone: p }; save(); render(false); toast('Napas Buddy tersimpan.');
  },
  zone(f) { const z = f.zone.trim(); if (z) { S.zones.push(z); save(); render(false); } },
  profil(f) { S.name = f.name.trim(); S.reason = f.reason.trim(); S.target = +f.target; save(); toast('Perubahan tersimpan.'); },
};
const LIVE = {
  consent(el) { S.consent[el.name] = el.checked; },
  look(el) { S.large = el.checked; document.documentElement.classList.toggle('large', S.large); },
  alert(el) { if (el.type === 'checkbox') S.alert[el.name] = el.checked; else if (el.name === 'gap') S.alert.gap = +el.value; else if (el.value) S.alert[el.name] = el.value; },
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  if (el.tagName === 'A') e.preventDefault();
  ACT[el.dataset.act](el);
});
document.addEventListener('submit', e => {
  if (e.target.method === 'dialog') return;   // biarkan browser menutup jendela
  const k = e.target.dataset.form; e.preventDefault();
  if (k) FORM[k](Object.fromEntries(new FormData(e.target)), e.target);
});
document.addEventListener('change', e => {
  if (e.target.name === 'age') document.getElementById('guardian').hidden = e.target.value !== 'remaja';
  const k = e.target.form?.dataset.live; if (k) { LIVE[k](e.target); save(); }
});
addEventListener('hashchange', () => render());
addEventListener('storage', e => { if (!demo && [dataKey(), SESSION_KEY].includes(e.key)) { S = load(); render(false); } });
