'use strict';
// NaT: karakter interaktif, Beranda, dan ikon berwarna.
const ICONS = { Stres: '😣', 'Setelah makan': '🍽️', Kopi: '☕', Bosan: '🥱', Teman: '👋', Lainnya: '💭', Rumah: '🏠', Kantor: '💼', 'Sekolah/kampus': '🎒', 'Di jalan': '🛵', 'Tempat nongkrong': '🪑', beranda: '🏡', catatan: '📊', komunitas: '💬', belajar: '📚' };
const ico = k => ICONS[k] ? `<i class="ico" aria-hidden="true">${ICONS[k]}</i>` : '';

// ---------- gambar NaT ----------
const OUTFITS = {
  ikat: { name: 'Ikat kepala', day: 3, art: '<path d="M9 45Q50 24 91 45l-2 10Q50 35 11 55z" fill="#e5484d"/><path d="M88 46l18-8-4 11 8 7-20 0z" fill="#bd2f36"/>' },
  syal: { name: 'Syal angin', day: 7, art: '<path d="M12 83q38 22 76 0l3 9q-41 24-82 0z" fill="#1479bb"/><path d="M70 92l18-4 4 24-14-4z" fill="#0f5f94"/><path d="M26 90l4 9M44 95l1 9M62 95l-1 9" stroke="#bfe3f7" stroke-width="3"/>' },
  kacamata: { name: 'Kacamata keren', day: 14, art: '<path d="M4 50h92" stroke="#17323d" stroke-width="5"/><path d="M17 47h31v10a15 13 0 0 1-31 0zM52 47h31v10a15 13 0 0 1-31 0z" fill="#17323d"/><path d="M23 51l8 0-6 9zM58 51l8 0-6 9z" fill="#7fc1ff"/>' },
  sayap: { name: 'Sayap zamrud', day: 30, back: '<path d="M14 60C-6 34-22 34-26 40c2 14 8 20 14 22-6 2-8 4-9 7 8 10 22 10 36 4zM86 60c20-26 36-26 40-20-2 14-8 20-14 22 6 2 8 4 9 7-8 10-22 10-36 4z" fill="#a9f0c6" stroke="#0b8a4c" stroke-width="3" stroke-linejoin="round"/>', art: '' },
  medali: { name: 'Medali safir', day: 60, art: '<path d="M30 88l20 14 20-14" fill="none" stroke="#ffd447" stroke-width="5"/><path d="M50 98l10 8-10 13-10-13z" fill="#3c86e6" stroke="#fff" stroke-width="2.5"/>' },
  mahkota: { name: 'Mahkota napas', day: 90, art: '<path d="M27 33 21 8l15 9L50 0l14 17 15-9-6 25Q50 24 27 33z" fill="#ffd447" stroke="#b87400" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="19" r="4" fill="#e5484d"/>' },
};
const outfit = () => { const o = S && OUTFITS[S.acc]; return o && bestStreak() >= o.day ? S.acc : ''; };
const PAGE_MOOD = { craving: 'peduli', kambuh: 'peduli', bantuan: 'semangat', napas: 'tenang', catatan: 'mikir', rencana: 'mikir', lencana: 'bangga', demo: 'semangat', daftar: 'semangat', checkin: 'peduli' };
const open = (r = 12) => `<g class="n-eyes"><circle cx="34" cy="55" r="${r}" fill="#fff"/><circle cx="66" cy="55" r="${r}" fill="#fff"/><g class="n-pupil"><circle cx="34" cy="55" r="6" fill="#17323d"/><circle cx="66" cy="55" r="6" fill="#17323d"/><circle cx="36" cy="53" r="2" fill="#fff"/><circle cx="68" cy="53" r="2" fill="#fff"/></g></g>`;
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="#17323d" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const grin = '<path d="M33 73h34q-2 19-17 19T33 73z" fill="#7a1f35" stroke="#17323d" stroke-width="3" stroke-linejoin="round"/><path d="M41 86q9-6 18 0-4 5-9 5t-9-5z" fill="#ff7a90"/>';
const smile = line('M37 76q13 11 26 0');
const FACE = {
  senang: () => open() + smile,
  semangat: () => open(13) + grin,
  tenang: () => line('M25 56q9 7 18 0M57 56q9 7 18 0') + line('M43 78q7 5 14 0'),
  peduli: () => open() + line('M24 40l14-5M76 40l-14-5') + line('M42 80q8 4 16 0'),
  mikir: () => open() + line('M60 36q8-4 15 1') + line('M44 80h13'),
  bangga: () => `<polygon points="${poly(5, 14, 6, 34, 55)}" fill="#ffd447" stroke="#b87400" stroke-width="2"/><polygon points="${poly(5, 14, 6, 66, 55)}" fill="#ffd447" stroke="#b87400" stroke-width="2"/>` + grin,
  geli: () => line('M25 58l9-9 9 9M57 58l9-9 9 9') + grin,
  kaget: () => open(15) + '<ellipse cx="50" cy="82" rx="6" ry="8" fill="#7a1f35" stroke="#17323d" stroke-width="3"/>',
  tidur: () => line('M25 56q9 6 18 0M57 56q9 6 18 0') + '<ellipse cx="50" cy="80" rx="4" ry="5" fill="#7a1f35"/><text x="84" y="26" font-size="18" font-weight="800" fill="#126ba5" class="n-z">z</text><text x="96" y="12" font-size="13" font-weight="800" fill="#126ba5" class="n-z late">z</text>',
  tutup: () => smile,
};
const ARM = 'stroke="#1f7a43" stroke-width="9" stroke-linecap="round" fill="none"';
function natInner(mood) {
  const o = OUTFITS[outfit()], up = ['semangat', 'bangga', 'geli'].includes(mood), hide = mood === 'tutup';
  return `${o?.back || ''}<g class="n-leaf"><path d="M50 27C49 11 58 2 74 2c0 15-9 22-24 25z" fill="#9be04f" stroke="#5a9e1c" stroke-width="2"/></g>
    <ellipse cx="35" cy="106" rx="11" ry="6" fill="#1f7a43"/><ellipse cx="65" cy="106" rx="11" ry="6" fill="#1f7a43"/>
    ${hide ? '' : `<path class="n-arm l" d="${up ? 'M10 62Q-6 54-8 38' : 'M9 70Q-5 76-6 88'}" ${ARM}/><path class="n-arm r" d="${up ? 'M90 62q16-8 18-24' : 'M91 70q14 6 15 18'}" ${ARM}/>`}
    <ellipse cx="50" cy="65" rx="44" ry="38" fill="#3dbb5e" stroke="#1f7a43" stroke-width="4"/><path d="M16 52Q26 34 44 33" stroke="#a5edb8" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle cx="20" cy="73" r="6.5" fill="#ff9db0" opacity=".75"/><circle cx="80" cy="73" r="6.5" fill="#ff9db0" opacity=".75"/>
    ${(FACE[mood] || FACE.senang)()}${hide ? `<path d="M8 82Q12 58 34 55M92 82Q88 58 66 55" ${ARM.replace('width="9"', 'width="11"')}/><circle cx="35" cy="55" r="13" fill="#2e9f5b"/><circle cx="65" cy="55" r="13" fill="#2e9f5b"/>` : ''}${o?.art || ''}`;
}
const nat = (cls = 'nat', mood = PAGE_MOOD[route()[0]] || 'senang') => `<svg class="${cls}" data-mood="${mood}" viewBox="-28 -6 156 122" aria-hidden="true">${natInner(mood)}</svg>`;
const natButton = (cls, mood) => `<button type="button" class="nat-btn" aria-label="Sentuh NaT">${nat(cls, mood)}</button>`;
const say = (t, mood) => `<div class="say">${natButton('nat', mood)}<p aria-live="polite">${t}</p></div>`;
function setMood(el, mood) { if (el && el.dataset.now !== mood) { el.dataset.now = mood; el.innerHTML = natInner(mood); } }
const calm = el => setMood(el, el.dataset.mood);

// ---------- reaksi ----------
const LINES = {
  umum: ['Hihi, geli!', 'Tos dulu! Kamu hebat.', 'Daunku goyang kalau kamu senang.', 'Satu napas, satu langkah.', 'Aku di sini, ya.'],
  craving: ['Pegang tanganku. Tarik napas…', 'Ombaknya akan lewat.', 'Kamu lebih besar dari dorongan ini.'],
  kambuh: ['Peluk dulu, sini.', 'Besok kita coba lagi, ya.'],
  napas: ['Ssst… rasakan udaranya.', 'Pelan-pelan saja.'],
};
let poked = 0;
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function react(el, move, mood = 'geli', ms = 1500) {
  clearTimeout(el._t); setMood(el, mood); el.classList.remove('jump', 'wiggle', 'spin', 'dance', 'inhale');
  void el.getBoundingClientRect(); el.classList.add(move);
  el._t = setTimeout(() => { el.classList.remove(move); calm(el); }, ms);
}
function sparkle(el, set = ['💚', '🍃', '✨']) {
  if (still()) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 7; i++) {
    const s = document.createElement('span'); s.className = 'spark'; s.textContent = set[i % set.length];
    s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 3}px;--x:${(i - 3) * 24}px;--y:${-50 - (i * 37) % 50}px`;
    s.setAttribute('aria-hidden', 'true'); document.body.append(s); setTimeout(() => s.remove(), 1000);
  }
}
document.addEventListener('click', e => {
  const host = e.target.closest('.nat-btn, svg.nat'); if (!host || host.closest('a, .badge, .nw, .btn')) return;
  const el = host.matches('svg') ? host : host.querySelector('svg'), p = route()[0], lines = LINES[p === 'bantuan' ? 'craving' : p] || LINES.umum;
  react(el, ['jump', 'wiggle', 'spin'][poked % 3]); sparkle(el);
  const talk = el.closest('.say, .scene, .hero, .try-out')?.querySelector('.say p, .say-bubble') || el.closest('.say')?.querySelector('p');
  if (talk) talk.textContent = lines[poked % lines.length];
  poked++;
});
// Mata mengikuti kursor atau jari; NaT tertidur bila lama tidak ada gerakan.
let idle, frame;
function awake(e) {
  document.querySelectorAll('svg.nat[data-now="tidur"]').forEach(calm);
  clearTimeout(idle); idle = setTimeout(() => document.querySelectorAll('.nat-btn svg.nat').forEach(el => { if (!timer) setMood(el, 'tidur'); }), 30000);
  if (e.clientX == null || frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    document.querySelectorAll('svg.nat').forEach(el => {
      const r = el.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120) * 5;
      el.style.setProperty('--ex', `${dx / d * k}px`); el.style.setProperty('--ey', `${dy / d * k}px`);
    });
  });
}
['pointermove', 'pointerdown', 'keydown', 'scroll'].forEach(t => addEventListener(t, awake, { passive: true }));
// NaT menanggapi isian.
const SCORE_TALK = { 1: ['senang', 'Masih ringan. Kita lewati bareng!'], 2: ['senang', 'Oke, kamu pegang kendali.'], 3: ['mikir', 'Mulai terasa, ya. Tarik napas dulu.'], 4: ['peduli', 'Kuat, ya. Aku temani, jangan sendirian.'], 5: ['kaget', 'Itu berat sekali. Yuk, hubungi Napas Buddy setelah ini.'] };
document.addEventListener('change', e => {
  const t = e.target, el = document.querySelector('.say svg.nat, .auth-side svg.nat');
  if (t.name === 'score' && SCORE_TALK[t.value]) { const [m, s] = SCORE_TALK[t.value]; el.dataset.mood = m; setMood(el, m); document.querySelector('.say p').textContent = s; }
  if (t.name === 'try') { const n = document.querySelector('.try-out svg.nat'); if (n) react(n, 'jump', 'semangat'); }
  if (t.matches('[data-show]')) setMood(el, t.checked ? 'kaget' : 'tutup');
});
document.addEventListener('focusin', e => { if (e.target.type === 'password') setMood(document.querySelector('.auth-side svg.nat'), 'tutup'); });
document.addEventListener('focusout', e => { if (e.target.matches('.auth-main [autocomplete$=password]')) { const el = document.querySelector('.auth-side svg.nat'); if (el) calm(el); } });

// ---------- perayaan ----------
function celebrate(title, text) {
  const d = document.createElement('dialog'), colors = ['#ffc93c', '#3dbb5e', '#2aa5f0', '#ff6f91', '#8b5cf6'];
  d.className = 'party'; d.setAttribute('aria-label', title);
  d.innerHTML = `${still() ? '' : Array.from({ length: 36 }, (_, i) => `<i class="confetti" style="left:${(i * 37) % 100}%;background:${colors[i % 5]};animation-delay:${(i % 9) * .13}s"></i>`).join('')}${nat('nat dance', 'bangga')}<h2>${title}</h2><p>${text}</p><form method="dialog"><button class="btn wide big">Lanjut</button></form>`;
  d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal();
}

// ---------- kepala aplikasi ----------
const short = n => n >= 1e6 ? 'Rp' + (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt' : n >= 1000 ? 'Rp' + Math.round(n / 1000) + ' rb' : 'Rp' + Math.round(n);
const hud = () => `<nav class="hud" aria-label="Ringkasan"><a href="#/beranda"><i aria-hidden="true">🔥</i><span class="sr">Hari beruntun: </span>${streak()}</a>${S.smoke.perDay ? `<a href="#/beranda" class="gold"><i aria-hidden="true">💰</i><span class="sr">Hemat: </span>${short(saved().money)}</a>` : ''}<a href="#/lencana" class="violet"><i aria-hidden="true">🏅</i><span class="sr">Lencana: </span>${TARGETS.filter(t => bestStreak() >= t).length}</a><a href="#/pengaturan" class="gear" aria-label="Pengaturan"><i aria-hidden="true">⚙️</i></a></nav>`;

// ---------- beranda ----------
function pathCard() {
  const d = streak(), a = Math.max(1, d - 1), days = Array.from({ length: 5 }, (_, i) => a + i), goal = S.target > days[4] ? S.target : TARGETS.find(t => t > days[4]);
  if (goal) days.push(goal);
  const at = d ? d : 1, shift = [0, 62, 84, 34, -34, 0];
  return `<section class="path"><h2>Jalan Napas</h2><p>Setiap hari bebas rokok membuka satu langkah.</p><ol>${days.map((n, i) => {
    const ok = n <= d, badge = TARGETS.includes(n);
    return `<li class="${ok ? 'done' : ''} ${n === at ? 'now' : ''} ${i === 5 ? 'goal' : ''}" style="--s:${shift[i]}px">${badge ? `<a href="#/lencana" aria-label="Lencana hari ke-${n}${ok ? ', didapat' : ''}">${badgeArt(n, !ok)}</a>` : `<div class="step"><span class="sr">${ok ? 'Selesai: ' : ''}</span>${ok ? '✓' : n}</div>`}<span class="day">Hari ${n}</span>${n === at ? nat('nat walker', 'semangat') : ''}</li>`;
  }).join('')}</ol></section>`;
}
V.beranda = () => {
  const d = streak(), wait = untilStart(), left = Math.max(0, S.target - d), today = dayKey(), now = new Date(), mon = addDays(now, -((now.getDay() + 6) % 7));
  const todays = S.events.filter(e => e.type === 'craving' && dayKey(new Date(e.t)) === today), passed = todays.filter(e => e.passed).length, lapsed = S.checkins[today] === 'lapse';
  const msg = wait ? 'Masa persiapan juga penting. Kenali pemicumu dari sekarang.' : lapsed ? 'Terima kasih sudah jujur. Kita lanjut pelan-pelan, ya.' : todays.length ? `${todays.length} craving hari ini, ${passed} sudah kamu lewati.` : 'Hai! Sentuh aku, dong.';
  return `<section class="scene">${hills}<div class="scene-top"><h1 tabindex="-1">Halo, ${esc(S.name || 'teman')}!</h1><p class="say-bubble" aria-live="polite">${msg}</p></div>
    ${natButton('nat big-nat', lapsed ? 'peduli' : d >= S.target ? 'bangga' : 'senang')}
    <div class="scene-count"><p>${wait ? `<b>${wait}</b> hari menuju hari mulai` : `<b>${d}</b> hari bebas rokok`}</p><div class="progress"><i style="width:${Math.min(100, d / S.target * 100)}%"></i></div><p class="small">${left ? `${left} hari lagi menuju target ${S.target} hari` : 'Target tercapai!'}</p></div></section>
  <a class="btn amber wide big" href="#/craving">Aku sedang craving</a>
  ${wait ? '' : S.checkins[today] ? '<p class="done-note">Check-in hari ini sudah tersimpan.</p>' : '<a class="btn wide big" href="#/checkin">Check-in hari ini</a>'}
  ${!left && !wait ? '<a class="btn ghost" href="#/pengaturan">Pilih target berikutnya</a>' : ''}
  <div class="card week">${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((n, i) => { const k = dayKey(addDays(mon, i)), c = S.checkins[k]; return `<div>${n}<div class="dot ${c === 'free' ? 'ok' : c === 'lapse' ? 'lapse' : ''} ${k === today ? 'today' : ''}" role="img" aria-label="${c === 'free' ? 'bebas rokok' : c === 'lapse' ? 'sempat merokok' : 'belum check-in'}">${c === 'free' ? '✓' : c === 'lapse' ? '↻' : ''}</div></div>`; }).join('')}</div>
  <nav class="tiles" aria-label="Fitur lain"><a class="t-nat" href="#/nat">${nat('nat', 'semangat')}<b>Main dengan NaT</b><span>Tos, menari, dan ganti gaya</span></a><a class="t-chat" href="#/obrolan/nat"><i aria-hidden="true">💬</i><b>Chat NaT</b><span>Cerita atau minta ide</span></a><a class="t-plan" href="#/rencana"><i aria-hidden="true">🧭</i><b>Rencana pemicu</b><span>Siapkan langkahmu</span></a><a class="t-badge" href="#/lencana">${badgeArt(topBadge() || 3, !topBadge())}<b>Lencana</b><span>${topBadge() ? BADGES[topBadge()].name : 'Lihat pencapaian'}</span></a><a class="t-watch" href="#/alert"><i aria-hidden="true">⌚</i><b>Napas Alert</b><span>Simulasi jam tangan</span></a></nav>
  ${pathCard()}
  <div class="card stats"><div><b>${totalFree()}</b>total hari bebas</div><div><b>${bestStreak()}</b>rekor beruntun</div><div><b>${S.events.filter(e => e.passed).length}</b>craving terlewati</div></div>
  ${savingsCard()}`;
};

// ---------- main dengan NaT ----------
Object.assign(TITLES, { nat: 'Main dengan NaT' });
V.nat = () => `<h1 tabindex="-1">Main dengan NaT</h1>
  <section class="scene play">${hills}<div class="scene-top"><p class="say-bubble" aria-live="polite">Mau main apa kita?</p></div>${natButton('nat big-nat', 'senang')}</section>
  <div class="plays"><button class="btn" data-act="play" data-m="tos">✋ Tos</button><button class="btn pink" data-act="play" data-m="elus">💗 Elus</button><button class="btn violet" data-act="play" data-m="tari">🎵 Menari</button><button class="btn sky" data-act="play" data-m="napas">🍃 Napas</button></div>
  <section class="card stack"><h2>Gaya NaT</h2><p>Gaya baru terbuka bersama lencanamu.</p><div class="outfits"><button data-act="wear" data-k="" aria-pressed="${!outfit()}"><svg viewBox="-28 -6 156 126" aria-hidden="true"><ellipse cx="50" cy="65" rx="44" ry="38" fill="#cdeed6"/></svg><b>Polos</b><span>Selalu ada</span></button>${Object.entries(OUTFITS).map(([k, o]) => { const ok = bestStreak() >= o.day; return `<button data-act="wear" data-k="${k}" aria-pressed="${outfit() === k}" ${ok ? '' : 'disabled'}><svg viewBox="-28 -6 156 126" aria-hidden="true">${o.back || ''}<ellipse cx="50" cy="65" rx="44" ry="38" fill="#cdeed6"/>${o.art}</svg><b>${o.name}</b><span>${ok ? 'Terbuka' : `🔒 Hari ke-${o.day}`}</span></button>`; }).join('')}</div></section>`;
const PLAY = { tos: ['jump', 'semangat', 1500, 'Tos! Mantap!', ['✋', '⭐', '💥']], elus: ['wiggle', 'geli', 1800, 'Hihihi, geli! Lagi, dong.', ['💗', '💚']], tari: ['dance', 'bangga', 3200, 'Goyang terus sampai cravingnya lewat!', ['🎵', '🎶', '✨']], napas: ['inhale', 'tenang', 10000, 'Tarik napas 4 detik… lalu embuskan 6 detik.', ['🍃']] };
ACT.play = el => { const [move, mood, ms, t, set] = PLAY[el.dataset.m], n = document.querySelector('.big-nat'); react(n, move, mood, ms); sparkle(n, set); document.querySelector('.say-bubble').textContent = t; };
ACT.wear = el => { S.acc = el.dataset.k; save(); render(false); const n = document.querySelector('.big-nat'); react(n, 'jump', 'semangat'); sparkle(n, ['✨']); document.querySelector('.say-bubble').textContent = S.acc ? 'Wah, aku suka gaya ini!' : 'Kembali jadi diriku yang polos.'; };
