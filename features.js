'use strict';
// Fitur tambahan. Memakai fungsi dari app.js dan data contoh dari dummy.js.
Object.assign(TITLES, { demo: 'Akun contoh', rencana: 'Rencana pemicu', lencana: 'Lencana', obrolan: 'Obrolan' });
OPEN.push('demo');
const rupiah = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const DUMMY_NOTE = '<p class="small muted">Data contoh untuk prototype.</p>';

// ---------- penghematan dan profil merokok ----------
const saved = () => { const s = S.smoke, sticks = totalFree() * s.perDay; return { sticks, money: sticks / s.pack * s.price }; };
function savingsCard() {
  if (!S.smoke.perDay) return '<a class="card" href="#/pengaturan" style="text-decoration:none"><b>Hitung penghematanmu</b><br><span class="muted">Isi jumlah batang per hari dan harga rokok</span></a>';
  const x = saved();
  return `<section class="card"><div class="stats" style="grid-template-columns:1fr 1fr"><div><b>${x.sticks.toLocaleString('id-ID')}</b>batang tidak diisap</div><div><b>${rupiah(x.money)}</b>uang dihemat</div></div><p class="small muted" style="margin-top:8px">Perkiraan dari kebiasaanmu sebelumnya.</p></section>`;
}
const smokeFields = (s = {}, ready = '') => `
  <label><span class="label">Batang per hari</span><input type="number" name="perDay" min="0" max="100" inputmode="numeric" value="${s.perDay || ''}"></label>
  <div class="row"><label style="flex:1"><span class="label">Harga per bungkus (Rp)</span><input type="number" name="price" min="0" max="1000000" inputmode="numeric" value="${s.price || ''}"></label>
  <label style="flex:1"><span class="label">Isi per bungkus</span><input type="number" name="pack" min="1" max="50" inputmode="numeric" value="${s.pack || 16}"></label></div>
  <fieldset><legend>Seberapa siap kamu berhenti?</legend>${chips('ready', Object.entries(READY), { sel: ready })}</fieldset>`;
FORM.smoke = f => { S.smoke = { perDay: +f.perDay, price: +f.price, pack: +f.pack }; S.ready = f.ready || ''; S = clean(S); save(); toast('Kebiasaan tersimpan.'); };

// ---------- akun contoh dan mode demo ----------
V.demo = () => `<h1 tabindex="-1">Pilih akun contoh</h1>${say('Coba Napas Track dengan riwayat 14 hari yang sudah terisi.')}
  <p class="note">Ketiga orang ini fiktif. Data demo terpisah dari datamu dan hilang saat tab ditutup.</p>
  ${Object.entries(DEMO_USERS).map(([k, u]) => `<section class="card stack"><div><h2>${u.name}</h2><p class="muted">${AGES[u.age]}</p></div><p>${u.about}. ${u.free} hari bebas rokok.</p><button class="btn" data-act="demo" data-k="${k}">Masuk sebagai ${u.name}</button></section>`).join('')}
  <a class="link" href="${S ? '#/beranda' : '#/'}">Kembali</a>`;
ACT.demo = el => { demo = true; S = makeDemo(el.dataset.k); chats = {}; activeId = null; save(); go('beranda'); };
ACT.exitDemo = () => { sessionStorage.removeItem(DEMO_KEY); demo = false; chats = {}; activeId = null; S = load(); go(''); toast('Keluar dari mode demo.'); };

// ---------- rencana pemicu ----------
V.rencana = () => `<h1 tabindex="-1">Rencana hadapi pemicu</h1>${say('Siapkan dari sekarang, supaya nanti tidak perlu berpikir lama.')}
  <form class="card stack" data-form="rencana">${TRIGGERS.map(t => `<label><span class="label">${t === 'Lainnya' ? 'Kalau ada pemicu lain, aku akan…' : `Kalau pemicunya ${t.toLowerCase()}, aku akan…`}</span><input type="text" name="${t}" maxlength="120" value="${esc(S.plans[t])}" placeholder="${esc(PLAN_IDEAS[t])}" autocomplete="off"></label>`).join('')}
  <button class="btn">Simpan rencana</button><button type="button" class="link" data-act="ideas">Isi yang kosong dengan contoh</button></form>`;
FORM.rencana = f => { S.plans = f; S = clean(S); save(); toast('Rencana tersimpan. NaT akan mengingatkanmu.'); go('beranda'); };
ACT.ideas = () => TRIGGERS.forEach(t => { const i = document.querySelector(`[name="${t}"]`); if (!i.value) i.value = PLAN_IDEAS[t]; });
const planNote = () => S.plans[lastTrigger] ? `<p class="warn"><b>Rencanamu:</b> ${esc(S.plans[lastTrigger])}</p>` : '';

// ---------- cadangan ----------
const backupCard = () => `<section class="card stack"><h2>Cadangkan dan pulihkan</h2><p>Simpan berkas cadangan untuk pindah perangkat. Isinya tidak dienkripsi, jadi simpan di tempat yang aman.</p>
  <button class="btn ghost" data-act="backup">Unduh cadangan</button><label><span class="label">Pulihkan dari berkas cadangan</span><input type="file" id="restore" accept=".json,application/json"></label><p class="small muted">Memulihkan akan mengganti data yang sedang dipakai.</p></section>`;
ACT.backup = () => download(JSON.stringify({ app: 'napas-track', data: S }), `cadangan-napas-track-${dayKey()}.json`, 'application/json');
async function restore(file) {
  try {
    if (file.size > 5e6) throw 0;
    const j = JSON.parse(await file.text()), s = j.app === 'napas-track' && clean(j.data);
    if (!s) throw 0;
    S = s; activeId = null; save(); go('beranda'); toast('Data berhasil dipulihkan.');
  } catch { toast('Berkas ini bukan cadangan Napas Track yang valid.'); }
}
document.addEventListener('change', e => { if (e.target.id === 'restore' && e.target.files[0]) restore(e.target.files[0]); });

// ---------- komunitas ----------
function sessions() {
  const now = new Date(), first = addDays(now, (6 - now.getDay() + 7) % 7);
  return [0, 1, 2, 3].map(i => {
    const d = addDays(first, i * 7), id = dayKey(d), n = Math.floor(dayDiff('2024-01-06', id) / 7);
    return { id, d, topic: CIRCLE_TOPICS[n % CIRCLE_TOPICS.length], online: n % 2 === 0, taken: 5 + n % 4 + (S.joined.includes(id) ? 1 : 0) };
  });
}
function matches() {
  const c = {}; S.events.forEach(e => { if (e.trigger && !e.wrong) c[e.trigger] = (c[e.trigger] || 0) + 1; });
  const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0];
  return DUMMY_BUDDIES.filter(b => b.age === S.age).map(b => ({ ...b, fit: b.skill.includes(top) ? top : '' })).sort((a, b) => !!b.fit - !!a.fit);
}
V.komunitas = () => {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), n = new Date(y, m + 1, 0).getDate(), off = (new Date(y, m, 1).getDay() + 6) % 7;
  return `<h1 tabindex="-1">Komunitas</h1>
  <section class="card stack"><h2>Napas Buddy</h2>${S.buddy ? `<p>${esc(S.buddy.name)} adalah pendampingmu${S.buddy.dummy ? ' (akun contoh)' : ''}.</p>${buddyBlock(false)}<button class="link" data-act="unbuddy">Ganti pendamping</button>`
    : `<p>Pendamping yang cocok dengan usia${S.events.length ? ' dan pemicumu' : 'mu'}:</p>${DUMMY_NOTE}<ul class="list">${matches().map(b => `<li class="row between"><div><b>${b.name}</b><br><span class="small muted">${b.role}${b.fit ? `<br>Berpengalaman dengan pemicu: ${b.fit.toLowerCase()}` : ''}</span></div><button class="btn ghost" data-act="pick" data-n="${b.name}">Pilih</button></li>`).join('')}</ul>
    <details><summary>Pakai orang yang kukenal</summary><form class="stack" data-form="buddy" style="margin-top:12px"><label><span class="label">Nama</span><input type="text" name="name" maxlength="30" required autocomplete="off"></label><label><span class="label">Nomor WhatsApp</span><input type="tel" name="phone" placeholder="0812xxxxxxxx" required autocomplete="off"></label><p class="error" role="alert"></p><button class="btn">Simpan pendamping</button></form></details>`}</section>
  <section class="card stack"><h2>Grup NAPAS BARU</h2>${CONFIG.groupUrl ? `<a class="btn" target="_blank" rel="noopener" href="${esc(CONFIG.groupUrl)}">Gabung grup WhatsApp</a><p class="small muted">Di WhatsApp, nomor dan nama profilmu terlihat oleh anggota lain, termasuk bila kamu anonim di Napas Track.</p>` : `<a class="btn ghost" href="#/obrolan/grup">Buka grup contoh</a>${DUMMY_NOTE}`}</section>
  <section class="card stack"><h2>Lingkar Berbagi</h2><p>Kelompok kecil, paling banyak 10 orang.</p>${DUMMY_NOTE}
    <ul class="list">${sessions().map(s => { const j = S.joined.includes(s.id); return `<li class="row between"><div><b>${s.d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}, 16.00</b><br>${s.topic}<br><span class="small muted">${s.online ? 'Daring' : 'Luring'} · ${s.taken}/10 peserta</span></div><button class="btn ${j ? 'ghost' : ''}" data-act="join" data-id="${s.id}" aria-label="${j ? 'Batalkan' : 'Daftar'} sesi ${s.topic}">${j ? 'Batalkan' : 'Daftar'}</button></li>`; }).join('')}</ul>
    <h3>${now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</h3><div class="cal">${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(d => `<b>${d}</b>`).join('')}${'<span></span>'.repeat(off)}${Array.from({ length: n }, (_, i) => `<span class="${new Date(y, m, i + 1).getDay() === 6 ? 'sat' : ''}">${i + 1}</span>`).join('')}</div></section>
  <section class="card stack"><h2>Ruang bebas asap</h2><p>Catat tempat yang sudah kalian sepakati bersama.</p>
    <ul class="list">${S.zones.map((z, i) => `<li class="row between"><span>${esc(z)}</span><button class="link" data-act="unzone" data-i="${i}">Hapus</button></li>`).join('')}</ul>
    <form class="stack" data-form="zone"><label><span class="label">Nama tempat</span><input type="text" name="zone" maxlength="50" required autocomplete="off" placeholder="Misalnya ruang tamu"></label><button class="btn ghost">Tambahkan</button></form></section>`;
};
ACT.pick = el => { S.buddy = { name: el.dataset.n, dummy: true }; delete chats.buddy; save(); render(false); toast(`${el.dataset.n} menjadi Napas Buddy-mu.`); };
ACT.join = el => { const id = el.dataset.id, j = S.joined.includes(id); S.joined = j ? S.joined.filter(x => x !== id) : [...S.joined, id]; save(); render(false); toast(j ? 'Pendaftaran dibatalkan.' : 'Kamu terdaftar di sesi contoh ini.'); };

// ---------- obrolan: NaT, Buddy contoh, grup contoh ----------
let chats = {};   // hanya di memori, hilang saat halaman dimuat ulang
const CH = {
  nat: { title: () => 'Chat NaT', note: 'NaT menjawab dari daftar kata kunci, bukan AI atau tenaga kesehatan. Obrolan tidak disimpan.', seed: () => [['NaT', 'Halo! Aku NaT. Apa yang sedang kamu rasakan?']] },
  buddy: { title: () => S.buddy?.name || 'Napas Buddy', note: 'Ini obrolan contoh. Balasannya otomatis, tidak ada orang yang membaca pesanmu.', seed: () => [[S.buddy.name, 'Hai! Kabari aku kapan saja kalau dorongannya datang.']] },
  grup: { title: () => 'Grup NAPAS BARU', note: 'Ini grup contoh dengan anggota fiktif. Pesanmu tidak dikirim ke siapa pun.', seed: () => DUMMY_GROUP.map(x => [...x]) },
};
V.obrolan = arg => {
  const k = Object.hasOwn(CH, arg) && (arg !== 'buddy' || S.buddy?.dummy) ? arg : 'nat', c = CH[k];
  const log = chats[k] ||= c.seed();
  return `<h1 tabindex="-1">${esc(c.title())}</h1><p class="note small">${c.note}</p>
  <div class="chat" role="log" aria-live="polite">${log.map(([who, t]) => `<div class="msg ${who ? '' : 'me'}">${who ? `<b>${esc(who)}</b>` : ''}${esc(t)}</div>`).join('')}</div>
  ${k === 'nat' ? `<div class="chips">${NAT_QUICK.map(t => `<button class="btn ghost" data-act="quick" data-t="${t}">${t}</button>`).join('')}</div>` : ''}
  <form class="row" data-form="chat" data-k="${k}"><label style="flex:1;min-width:0"><span class="sr">Tulis pesan</span><input type="text" name="t" maxlength="300" required autocomplete="off" placeholder="Tulis pesan"></label><button class="btn">Kirim</button></form>`;
};
const find = (rules, t) => rules.find(([re]) => re.test(t))?.[1];
function answer(k, t, n) {
  const safe = find(SAFETY_REPLIES, t); if (safe) return ['NaT', safe];
  if (k === 'nat') return ['NaT', find(NAT_REPLIES, t) || NAT_DEFAULT];
  return k === 'buddy' ? [S.buddy.name, BUDDY_REPLIES[n % BUDDY_REPLIES.length]] : GROUP_REPLIES[n % GROUP_REPLIES.length];
}
function send(k, t) {
  t = t.trim(); if (!t) return;
  const log = chats[k], n = log.filter(m => !m[0]).length, r = answer(k, t, n);
  const show = focus => { if (chats[k] !== log || route()[0] !== 'obrolan') return; render(false); const f = document.querySelector('[data-form=chat]'); f.scrollIntoView({ block: 'end' }); if (focus) f.t.focus({ preventScroll: true }); };
  log.push(['', t]); show(true);
  setTimeout(() => { log.push(r); const f = document.querySelector('[data-form=chat]'), draft = f?.t.value; show(true); const g = document.querySelector('[data-form=chat]'); if (draft && g) g.t.value = draft; }, 600);
}
FORM.chat = (f, form) => send(form.dataset.k, f.t);
ACT.quick = el => send('nat', el.dataset.t);

// ---------- jam contoh ----------
const watchStatus = () => S.alert.paired
  ? '<div class="card row between"><div><b>NaT Watch (contoh)</b><br><span class="small muted">Tersambung · Baterai 82% · Sensor gerak aktif</span></div><button class="link" data-act="pair">Putuskan</button></div>'
  : '<button class="btn wide" data-act="pair">Sambungkan jam contoh</button>';
ACT.pair = () => { S.alert.paired = !S.alert.paired; S.alert.screen = S.alert.why = ''; save(); render(false); toast(S.alert.paired ? 'Jam contoh tersambung.' : 'Jam contoh diputuskan.'); };

S = load();
render();
