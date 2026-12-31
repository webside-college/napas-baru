'use strict';
// Halaman depan NAPAS BARU.
const lungs = () => {
  const lobe = 'M576 354C462 338 366 476 366 594c0 56 34 88 80 88 74 0 130-58 130-140z';
  const tube = 'M600 230V425C600 500 520 520 438 642M600 425C600 500 680 520 762 642';
  const twigs = 'M450 528l72 6M486 576l12 60M750 528l-72 6M714 576l-12 60';
  return `<svg class="lungs" viewBox="330 200 540 510" aria-hidden="true">
    <g class="lobes"><path d="${lobe}" fill="#1479bb"/><path d="${lobe}" fill="#2e9f5b" transform="matrix(-1 0 0 1 1200 0)"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${tube}" stroke="#fff" stroke-width="46"/><path d="${tube}" stroke="#0b4f6c" stroke-width="18"/><path d="${twigs}" stroke="#fff" stroke-width="12"/></g></g></svg>`;
};
const hills = `<svg class="hills" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 130C220 40 420 60 660 130s520 60 780-40v170H0z" fill="#a9dbb9"/><path d="M0 190c260-80 470-40 720 0s480 20 720-50v120H0z" fill="#5dba7d"/><path d="M0 230c300-50 560-20 800 0s440 0 640-30v60H0z" fill="#1f7a43"/></svg>`;
const cloud = c => `<svg class="cloud ${c}" viewBox="0 0 200 80" aria-hidden="true"><path d="M40 72a26 26 0 0 1 2-52 40 40 0 0 1 74-4 30 30 0 0 1 44 20 18 18 0 0 1 0 36z" fill="#fff"/></svg>`;

V[''] = () => {
  const start = S ? '#/beranda' : account() ? '#/mulai' : '#/daftar', guest = demo || !account();
  return `
<header class="site-head"><div class="wrap">${brand('#/')}
  <nav aria-label="Navigasi utama"><a href="#/" data-act="goto" data-to="coba">Coba</a><a href="#/" data-act="goto" data-to="komponen">Komponen</a><a href="#/" data-act="goto" data-to="privasi">Privasi</a><a href="#/" data-act="goto" data-to="founder">Founder</a></nav>
  <div class="head-acts">${guest ? '<a class="btn ghost" href="#/masuk">Masuk</a>' : ''}<a class="btn" href="${guest ? '#/daftar' : start}">${guest ? 'Daftar' : S ? 'Buka' : 'Mulai'}</a></div></div></header>
<main id="main">
<section class="hero">${cloud('c1')}${cloud('c2')}${cloud('c3')}
  <div class="wrap"><div class="stack hero-text"><h1 tabindex="-1">Satu napas, satu hari bebas rokok.</h1>
    <p>Napas Track menemanimu saat dorongan merokok datang, dan mengingatkan bahwa kamu tidak berhenti sendirian.</p>
    <div class="row"><a class="btn big" href="${start}">${S ? 'Lanjutkan' : 'Mulai sekarang'}</a><a class="btn ghost big" href="#/demo">Lihat demo</a></div>
    <p class="small">Langsung di browser, tanpa unduhan. Bisa dengan akun atau tanpa akun.</p></div>
    <div class="breather"><div class="air"></div><div class="air late"></div>${lungs()}<p class="cue" aria-hidden="true"><span>Tarik napas…</span><span>Embuskan…</span></p></div></div>
  ${hills}${nat('nat hero-nat')}</section>

<section class="facts"><div class="wrap"><div class="fact"><b>85,7%</b><p>orang dewasa Indonesia tahu bahaya merokok.</p></div><div class="fact"><b>34,5%</b><p>tetap memakai tembakau, sekitar 70,2 juta orang.</p></div>
  <div><h2>Tahu saja belum cukup.</h2><p>Yang sering kurang adalah dukungan tepat saat dorongan datang.</p><p class="small">Sumber: <a href="https://www.who.int/indonesia/id/news/detail/22-08-2024-ministry-of-health-and-who-release-global-adult-tobacco-survey-indonesia-report-2021" target="_blank" rel="noopener">GATS Indonesia 2021</a></p></div></div></section>

<section class="band" id="coba"><div class="wrap try"><div class="stack"><h2>Apa yang biasanya memicu keinginan merokok?</h2><p>Pilih satu. NaT punya ide untuk langkah pertamamu.</p>
    <div class="chips">${TRIGGERS.slice(0, 5).map((t, i) => `<label><input type="radio" name="try" value="${t}" ${i ? '' : 'checked'}><span>${ico(t)}${t}</span></label>`).join('')}</div></div>
  <div class="try-out">${nat()}<div class="bubble" aria-live="polite"><p id="idea">${PLAN_IDEAS[TRIGGERS[0]]}</p></div><a class="btn amber" href="#/napas">Coba napas 2 menit</a></div></div></section>

<section class="band white" id="komponen"><div class="wrap"><h2>Empat bagian, satu lingkar dukungan</h2>
  <div class="bento">
    <article class="b-track"><div><h3>Napas Track</h3><p>Hitung hari bebas rokok, catat craving, dan temukan jam rawanmu.</p></div><div class="mini-bars" aria-hidden="true">${[28, 44, 36, 52, 100, 70, 22].map(h => `<i style="height:${h}%"></i>`).join('')}</div></article>
    <article class="b-circle"><div><h3>Lingkar NAPAS BARU</h3><p>Napas Buddy dan kelompok berbagi yang tidak menghakimi.</p></div><div class="mini-chat" aria-hidden="true"><span>Lagi pengen banget nih</span><span>Aku temani. Jalan sebentar, yuk!</span></div></article>
    <article class="b-herb"><div><h3>Napas Herba</h3><p>Jahe, kunyit, dan kencur dalam bentuk jamu, selalu tanpa dibakar.</p></div><div class="herb-pile">${['jahe', 'kunyit', 'kencur'].map(herbArt).join('')}</div></article>
    <article class="b-alert"><div><h3>Napas Alert</h3><p>Konsep jam tangan yang mengirim pesan di saat rawan. Di sini masih berupa simulasi.</p></div>${watch('pesan', { msg: 'Tarik napas dulu, yuk' })}</article>
  </div></div></section>

<section class="band" id="privasi"><div class="wrap private"><h2>Ceritamu, kendalimu.</h2><ul><li><b>Boleh anonim.</b> Pakai nama samaran atau kosongkan.</li><li><b>Izin mati sejak awal.</b> Kamu yang memilih apa yang dicatat.</li><li><b>Tersimpan di perangkatmu.</b> Tidak dikirim ke server, dan bisa dihapus kapan saja.</li></ul></div></section>

<section class="band white" id="founder"><div class="wrap founders"><div><h2>Dibuat oleh mahasiswa, untuk napas yang lebih lega</h2><p class="muted">Founder NAPAS BARU, UIN Syarif Hidayatullah Jakarta</p></div>
  <div class="people">${FOUNDERS.photos.map((p, i) => `<figure><img src="${p}" alt="Foto ${esc(FOUNDERS.names[i])}" width="560" height="700" loading="lazy"><figcaption>${esc(FOUNDERS.names[i])}</figcaption></figure>`).join('')}</div></div></section>

<section class="closing"><div class="wrap">${nat()}<h2>Mulai dari satu napas hari ini.</h2><a class="btn amber big" href="${start}">${S ? 'Lanjutkan' : 'Mulai sekarang'}</a></div></section>
</main>
<footer><div class="wrap small"><p>NAPAS BARU: Ekosistem Komunitas untuk Pemulihan Adiksi Tembakau dan Pengurangan Polusi Udara</p><p>${DISCLAIMER}</p></div></footer>`;
};
document.addEventListener('change', e => { if (e.target.name === 'try') document.getElementById('idea').textContent = PLAN_IDEAS[e.target.value]; });
