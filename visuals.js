'use strict';
// Gambar lencana dan jam tangan Napas Alert.

// ---------- lencana ----------
const BADGES = {
  3: { name: 'Langkah Pertama', tier: 'Perunggu', text: 'Tunas pertamamu tumbuh.' },
  7: { name: 'Seminggu Lega', tier: 'Perak', text: 'Tujuh hari, napas terasa lebih ringan.' },
  14: { name: 'Dua Minggu Tangguh', tier: 'Emas', text: 'Semangatmu terus menyala.' },
  30: { name: 'Sebulan Bernapas', tier: 'Zamrud', text: 'Sayapmu mulai terbuka.' },
  60: { name: 'Dua Bulan Kuat', tier: 'Safir', text: 'Sekuat dan sejernih kristal.' },
  90: { name: 'Napas Baru', tier: 'Legendaris', text: 'Kamu menemukan napas barumu.' },
};
let artId = 0;
const poly = (n, R, r, cx = 100, cy = 100) => Array.from({ length: n * 2 }, (_, i) => {
  const a = Math.PI * i / n - Math.PI / 2, d = i % 2 ? r : R; return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
}).join(' ');
const star = (x, y, s, fill = '#fff') => `<polygon points="${poly(5, s, s * .45, x, y)}" fill="${fill}" stroke="${fill}" stroke-width="1.5" stroke-linejoin="round"/>`;
const mirror = s => s + `<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
const miniLungs = (x, y, k, a, b, c) => { const lobe = 'M576 354C462 338 366 476 366 594c0 56 34 88 80 88 74 0 130-58 130-140z';
  return `<g transform="translate(${x} ${y}) scale(${k}) translate(-600 -470)"><path d="${lobe}" fill="${a}"/><path d="${lobe}" fill="${b}" transform="matrix(-1 0 0 1 1200 0)"/><path d="M600 240V425C600 500 540 520 470 610M600 425C600 500 660 520 730 610" fill="none" stroke="${c}" stroke-width="30" stroke-linecap="round"/></g>`; };
const laurel = (fill, n = 7) => mirror(Array.from({ length: n }, (_, i) => { const a = (112 + i * 17) * Math.PI / 180, x = 100 + 84 * Math.cos(a), y = 100 + 84 * Math.sin(a); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="14" fill="${fill}" transform="rotate(${112 + i * 17 + 24} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join(''));
const plaque = (n, fill, color = '#fff', w = 58) => `<rect x="${100 - w / 2}" y="158" width="${w}" height="32" rx="12" fill="${fill}" stroke="#fff" stroke-width="3"/><text x="100" y="181" text-anchor="middle" font-size="21" font-weight="800" fill="${color}">${n}</text>`;
const crown = (y, k = 1) => `<g transform="translate(100 ${y}) scale(${k})"><path d="M-30 14-36-16-17-3 0-26 17-3 36-16 30 14z" fill="#ffd447" stroke="#b87400" stroke-width="3" stroke-linejoin="round"/><circle cy="4" r="5" fill="#e5484d"/><circle cx="-17" cy="6" r="3.5" fill="#1479bb"/><circle cx="17" cy="6" r="3.5" fill="#2e9f5b"/></g>`;

const ART = {
  // Perunggu: koin sederhana dengan tunas
  3: g => `<circle cx="100" cy="98" r="70" fill="${g('#f0b98a', '#a85f2c')}"/><circle cx="100" cy="98" r="55" fill="#8e4c20"/><circle cx="100" cy="98" r="55" fill="none" stroke="#ffd9b5" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    <path d="M100 134V92" stroke="#cdeaa0" stroke-width="7" stroke-linecap="round"/><path d="M100 104C74 106 62 90 62 72c24-1 38 10 38 32z" fill="#a5d85a"/><path d="M100 94c0-22 14-34 38-34 1 20-12 34-38 34z" fill="#c6ec83"/><path d="M76 136q24-12 48 0" stroke="#d79a68" stroke-width="7" fill="none" stroke-linecap="round"/>${plaque(3, '#7a3f18')}`,
  // Perak: medali bergerigi dengan pita dan embusan angin
  7: g => `<path d="M62 130 44 188l24-9 14 17 14-54z" fill="#1479bb"/><path d="M138 130l18 58-24-9-14 17-14-54z" fill="#0f5f94"/><polygon points="${poly(16, 78, 69, 100, 92)}" fill="${g('#ffffff', '#8fa5b3')}" stroke="#7b919f" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="92" r="56" fill="${g('#5bb8ea', '#126ba5')}" stroke="#fff" stroke-width="4"/>
    <g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"><path d="M62 82h54a13 13 0 1 0-13-13"/><path d="M58 100h78a13 13 0 1 1-13 13"/><path d="M72 118h26"/></g>${plaque(7, '#0b4f6c')}`,
  // Emas: segi enam berlapis dengan api
  14: g => `<path d="M56 128 34 184l27-6 16 20 20-56z" fill="#e5484d"/><path d="M144 128l22 56-27-6-16 20-20-56z" fill="#bd2f36"/><path d="M100 10 176 52v84l-76 42-76-42V52z" fill="${g('#fff0a3', '#d98a00')}" stroke="#b86f00" stroke-width="4" stroke-linejoin="round"/><path d="M100 28 160 61v66l-60 33-60-33V61z" fill="${g('#ff9f2e', '#b8420f')}" stroke="#ffe27a" stroke-width="4" stroke-linejoin="round"/>
    <path d="M102 40c6 24 34 34 34 64a36 36 0 0 1-72 0c0-16 9-24 14-36 5 6 8 10 9 17 11-10 16-26 15-45z" fill="#ffd447"/><path d="M101 82c3 12 17 18 17 34a18 18 0 0 1-36 0c0-14 14-18 19-34z" fill="#fff6d0"/>${star(30, 28, 11, '#f0a500')}${star(170, 28, 11, '#f0a500')}${plaque(14, '#8f3300')}`,
  // Zamrud: perisai bersayap dengan paru-paru
  30: g => mirror(`<path d="M52 74C30 40 8 36 0 38c0 16 6 26 14 32-6 0-10 0-12 1 3 14 12 21 20 24-5 2-8 4-9 6 10 14 28 14 42 8z" fill="${g('#ffffff', '#a9dcc0')}" stroke="#2e9f5b" stroke-width="3" stroke-linejoin="round"/><path d="M14 70c14 3 24 8 34 18M22 95c10-1 18 1 26 6" stroke="#7cc79a" stroke-width="3" fill="none" stroke-linecap="round"/>`)
    + `<path d="M100 14c20 14 40 18 60 18 2 62-10 108-60 142C50 140 38 94 40 32c20 0 40-4 60-18z" fill="${g('#ffe88a', '#c98a10')}" stroke="#9a6500" stroke-width="3"/><path d="M100 30c16 10 30 14 46 15 0 48-10 84-46 111-36-27-46-63-46-111 16-1 30-5 46-15z" fill="${g('#4fd08a', '#0b6b3a')}"/><path d="M100 30c16 10 30 14 46 15 0 48-10 84-46 111z" fill="#003d1f" opacity=".2"/>${miniLungs(100, 92, .17, '#e9fff2', '#c4f5d8', '#ffe27a')}${star(100, 44, 8, '#ffe27a')}${plaque(30, '#0a5a31')}`,
  // Safir: kristal bersinar dengan daun salam dan mahkota
  60: g => `<polygon class="rays" points="${poly(12, 99, 62)}" fill="#bfe3ff"/>${laurel(g('#ffe88a', '#d08c00'))}<polygon points="${poly(12, 78, 69)}" fill="${g('#e4f4ff', '#3f7fe0')}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    <g stroke="#eaf6ff" stroke-width="2" stroke-linejoin="round"><path d="M66 74h68l18 24-52 52-52-52z" fill="#1c5fd1"/><path d="M66 74l-18 24h32z" fill="#7fc1ff"/><path d="M66 74h34L80 98z" fill="#b9e1ff"/><path d="M134 74h-34l20 24z" fill="#8ecbff"/><path d="M134 74l18 24h-32z" fill="#4a95ee"/><path d="M100 74 80 98h40z" fill="#e3f4ff"/><path d="M48 98h32l20 52z" fill="#3c86e6"/><path d="M80 98h40l-20 52z" fill="#64aef8"/></g>${crown(46, .85)}<g class="twinkle">${star(26, 26, 9, '#3f7fe0')}${star(176, 32, 7, '#64aef8')}${star(182, 168, 8, '#3f7fe0')}</g>${plaque(60, '#173f9c')}`,
  // Legendaris: sinar berputar, medali pelangi, dan NaT bermahkota
  90: g => `<g class="rays"><polygon points="${poly(16, 100, 58)}" fill="#ffd447"/><polygon points="${poly(16, 90, 58)}" fill="#fff1b0" transform="rotate(11 100 100)"/></g>${laurel(g('#7be39f', '#0b7a43'), 8)}<circle cx="100" cy="98" r="70" fill="${g('#fff3a8', '#d98a00')}" stroke="#9a5b00" stroke-width="3"/><circle cx="100" cy="98" r="60" fill="${g('#7a5cff', '#12b5c9', '#ff7ab8')}" stroke="#fff" stroke-width="4"/>
    <circle cx="100" cy="98" r="50" fill="#fff" opacity=".18"/><g transform="translate(58 58) scale(.84)"><path d="M50 26C49 11 58 2 73 3c0 14-9 21-23 23z" fill="#c7f27c"/><ellipse cx="50" cy="62" rx="44" ry="38" fill="#2e9f5b" stroke="#0f5a30" stroke-width="4"/><circle cx="34" cy="55" r="12" fill="#fff"/><circle cx="66" cy="55" r="12" fill="#fff"/><circle cx="36" cy="56" r="5.5" fill="#17323d"/><circle cx="64" cy="56" r="5.5" fill="#17323d"/><path d="M34 74q16 18 32 0z" fill="#fff" stroke="#17323d" stroke-width="3.5" stroke-linejoin="round"/></g>
    ${crown(48, 1.15)}<g class="twinkle">${star(22, 26, 11, '#ff7ab8')}${star(180, 30, 10, '#7a5cff')}${star(10, 128, 8, '#12b5c9')}${star(190, 124, 10, '#ff9f2e')}</g><path d="M26 158l16 14-16 14h38v-28zM174 158l-16 14 16 14h-38v-28z" fill="#a31f5b"/>${plaque(90, '#d6336c', '#fff', 84)}`,
};
function badgeArt(t, locked = false) {
  const id = 'art' + (++artId), defs = [];
  const g = (...c) => { defs.push(`<linearGradient id="${id}-${defs.length}" x1="0" y1="0" x2="${c.length > 2 ? 1 : 0}" y2="1">${c.map((x, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${x}"/>`).join('')}</linearGradient>`); return `url(#${id}-${defs.length - 1})`; };
  const body = ART[t](g);
  return `<svg class="art tier-${t} ${locked ? 'locked' : ''}" viewBox="-4 -4 208 208" aria-hidden="true"><defs>${defs.join('')}</defs><g class="art-body">${body}</g>${locked ? '<g transform="translate(100 92)"><circle r="27" fill="#0b4f6c" stroke="#fff" stroke-width="4"/><path d="M-7-3v-6a7 7 0 0 1 14 0v6" fill="none" stroke="#fff" stroke-width="4"/><rect x="-11" y="-3" width="22" height="16" rx="4" fill="#fff"/></g>' : ''}</svg>`;
}
let previewAll = false;
V.lencana = () => {
  const best = bestStreak(), got = TARGETS.filter(t => best >= t), next = TARGETS.find(t => best < t);
  return `<h1 tabindex="-1">Lencanamu</h1><p>${got.length} dari ${TARGETS.length} lencana sudah didapat. Lencana tetap milikmu, termasuk setelah kambuh.</p>
  ${next ? `<section class="card next">${badgeArt(next, !previewAll)}<div><h2>Berikutnya: ${BADGES[next].name}</h2><div class="progress" style="margin:10px 0 6px"><i style="width:${Math.min(100, streak() / next * 100)}%"></i></div><p class="muted small">${streak()} dari ${next} hari</p></div></section>` : ''}
  ${previewAll ? '<p class="warn"><b>Pratinjau desain.</b> Lencana yang belum didapat ikut ditampilkan.</p>' : ''}
  <div class="badges">${TARGETS.map(t => { const ok = best >= t; return `<button class="badge" data-act="badge" data-t="${t}">${badgeArt(t, !ok && !previewAll)}<span class="tier t${t}">${BADGES[t].tier}</span><b>${BADGES[t].name}</b><span class="small muted">${ok ? 'Sudah didapat' : `${t} hari bebas rokok`}</span></button>`; }).join('')}</div>
  <button class="btn ghost wide" data-act="previewAll">${previewAll ? 'Tutup pratinjau' : 'Pratinjau semua desain'}</button>`;
};
ACT.previewAll = () => { previewAll = !previewAll; render(false); };
ACT.badge = el => {
  const t = +el.dataset.t, ok = bestStreak() >= t, d = document.createElement('dialog');
  d.className = 'badge-dialog'; d.setAttribute('aria-label', BADGES[t].name);
  d.innerHTML = `${badgeArt(t, !ok && !previewAll)}<span class="tier t${t}">${BADGES[t].tier}</span><h2>${BADGES[t].name}</h2><p>${ok || previewAll ? BADGES[t].text : `Terbuka setelah ${t} hari bebas rokok beruntun.`}</p><form method="dialog"><button class="btn wide">Tutup</button></form>`;
  d.addEventListener('close', () => d.remove()); document.getElementById('main').append(d); d.showModal();
};
const topBadge = () => TARGETS.filter(t => bestStreak() >= t).pop();

// ---------- jam tangan ----------
let face = 'jam';
const FACES = { jam: 'Jam', hari: 'Hari bebas', napas: 'Napas' };
const clock = () => { const n = new Date(); return `${pad(n.getHours())}.${pad(n.getMinutes())}`; };
const ring = (p, body) => `<div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53" fill="none" stroke="#1c3d4b" stroke-width="9"/><circle cx="60" cy="60" r="53" fill="none" stroke="#4fd08a" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.max(1, Math.min(100, p))} 100" transform="rotate(-90 60 60)"/></svg><div>${body}</div></div>`;
function watch(kind, { msg = '', days = 0, target = 7, live = false } = {}) {
  const bar = `<div class="w-bar"><span class="w-time">${clock()}</span><span class="w-bat"><i></i>82%</span></div>`;
  const body = {
    off: '<div class="w-mid"><span class="w-off"></span><p>Belum tersambung</p></div>',
    jam: `<div class="w-mid"><b class="w-clock w-time">${clock()}</b><p>${new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })}</p></div><p class="w-status"><i></i>Memantau</p>`,
    hari: bar + ring(days / target * 100, `<b>${days}</b>dari ${target} hari`) + '<p class="w-foot">bebas rokok</p>',
    napas: bar + '<div class="w-breath"><div></div><p class="cue"><span>Tarik</span><span>Embuskan</span></p></div>',
    pesan: `${bar}<div class="w-msg">${nat()}<p>${esc(msg)}</p></div>${live ? '<div class="w-actions"><button data-act="face" data-f="napas">Napas</button><button data-act="face" data-f="jam">Tutup</button></div>' : ''}`,
  }[kind];
  return `<div class="nw ${live ? '' : 'small-watch'}" ${live ? 'id="watch"' : 'aria-hidden="true"'}><div class="strap top"></div><div class="case"><span class="crown"></span><span class="side"></span><div class="screen f-${kind}" ${live ? 'aria-live="polite"' : ''}>${body}</div></div><div class="strap bottom"></div></div>`;
}
const alertWatch = () => {
  const a = S.alert, k = !a.paired ? 'off' : face === 'pesan' && !a.screen ? 'jam' : face;
  return watch(k, { msg: a.screen, days: streak(), target: S.target, live: true })
    + (a.paired ? `<div class="chips faces" role="group" aria-label="Tampilan layar jam">${Object.entries(FACES).map(([f, l]) => `<button class="btn ghost ${f === k ? 'on' : ''}" data-act="face" data-f="${f}" aria-pressed="${f === k}">${l}</button>`).join('')}</div>` : '');
};
ACT.face = el => { face = el.dataset.f; render(false); };
setInterval(() => document.querySelectorAll('.w-time').forEach(e => { e.textContent = clock(); }), 10000);
