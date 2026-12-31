// DATA CONTOH UNTUK PROTOTYPE. Semua orang, pesan, dan angka di file ini fiktif.
const DEMO_USERS = {
  raka: { name: 'Raka', age: 'remaja', about: 'Pelajar, tergoda saat pulang sekolah bersama teman', target: 14, free: 5, reason: 'Ingin kuat main futsal lagi', smoke: { perDay: 4, price: 28000, pack: 16 }, ready: 'siap', triggers: ['Teman', 'Bosan', 'Teman', 'Stres'], places: ['Di jalan', 'Tempat nongkrong', 'Sekolah/kampus'], peak: 15, buddy: 'Bagas', plans: { Teman: 'Aku bilang "lagi puasa rokok", lalu beli minum.' } },
  dinda: { name: 'Dinda', age: 'muda', about: 'Mahasiswa, merokok saat stres karena tugas', target: 14, free: 12, reason: 'Ingin napas lebih lega dan hemat', smoke: { perDay: 8, price: 32000, pack: 16 }, ready: 'mulai', triggers: ['Stres', 'Stres', 'Kopi', 'Setelah makan'], places: ['Sekolah/kampus', 'Rumah', 'Tempat nongkrong'], peak: 18, buddy: 'Sari', plans: { Stres: 'Aku napas 2 menit, lalu jalan keliling kos.', Kopi: 'Aku ganti kopi sore dengan teh.' } },
  hadi: { name: 'Pak Hadi', age: 'dewasa', about: 'Bapak dua anak, merokok setelah makan dan saat berkumpul', target: 30, free: 21, reason: 'Demi anak-anak di rumah', smoke: { perDay: 12, price: 30000, pack: 12 }, ready: 'mulai', triggers: ['Setelah makan', 'Kopi', 'Setelah makan', 'Teman'], places: ['Rumah', 'Kantor', 'Tempat nongkrong'], peak: 19, buddy: 'Pak Yanto', plans: { 'Setelah makan': 'Saya langsung cuci piring dan sikat gigi.' } },
};

const DUMMY_BUDDIES = [
  { name: 'Bagas', age: 'remaja', role: 'Teman sebaya, 4 bulan bebas rokok', skill: ['Teman', 'Bosan'] },
  { name: 'Nisa', age: 'remaja', role: 'Teman sebaya, sesama peserta', skill: ['Stres'] },
  { name: 'Sari', age: 'muda', role: 'Rekan kampus, 8 bulan bebas rokok', skill: ['Stres', 'Kopi'] },
  { name: 'Dimas', age: 'muda', role: 'Rekan kerja, 1 tahun bebas rokok', skill: ['Teman', 'Setelah makan'] },
  { name: 'Pak Yanto', age: 'dewasa', role: 'Warga RT, 3 tahun bebas rokok', skill: ['Setelah makan', 'Kopi'] },
  { name: 'Bu Rina', age: 'dewasa', role: 'Kader komunitas, pendamping keluarga', skill: ['Stres', 'Bosan'] },
];

const DUMMY_GROUP = [
  ['Dimas', 'Hari ini rapat panjang, tapi berhasil lewat tanpa rokok.'],
  ['Sari', 'Keren! Tadi pakai cara apa?'],
  ['Dimas', 'Bawa botol minum dan keluar jalan 5 menit.'],
  ['Bu Rina', 'Jangan lupa Lingkar Berbagi hari Sabtu, ya.'],
];

const BUDDY_REPLIES = [
  'Makasih sudah cerita. Aku di sini. Dari 1 sampai 5, sekuat apa dorongannya?',
  'Wajar kok. Coba pindah tempat dulu, habis itu kabari aku lagi.',
  'Kamu sudah pernah melewati yang seperti ini. Mau napas bareng 2 menit?',
  'Aku bangga kamu tetap mencoba. Pelan-pelan saja.',
];
const GROUP_REPLIES = [['Sari', 'Semangat! Kami dukung.'], ['Pak Yanto', 'Pelan-pelan saja, yang penting jalan terus.'], ['Dimas', 'Aku juga pernah di posisi itu. Bisa lewat, kok.']];

// Jawaban NaT dipilih dari kata kunci, bukan AI.
const SAFETY_REPLIES = [
  [/bunuh diri|akhiri hidup|mengakhiri hidup|(ingin|mau|pengen|pengin) mati|menyakiti diri/i, 'Aku khawatir dengan keselamatanmu. Hubungi 119 ext. 8 sekarang, atau minta orang terdekat menemanimu. Bila ada bahaya langsung, hubungi 119 atau 112. Kamu tidak harus menghadapi ini sendirian.'],
  [/nyeri dada|sakit dada|dada (terasa )?(sakit|nyeri)|sesak|sulit bernapas|susah napas|batuk darah|pingsan/i, 'Keluhan itu perlu diperiksa tenaga kesehatan. Bila berat atau muncul tiba-tiba, segera hubungi 119 atau pergi ke IGD.'],
];
const NAT_REPLIES = [
  [/obat|nikotin|koyo|permen karet|vape|dosis|hamil|asma/i, 'Untuk obat, terapi nikotin, atau kondisi kesehatan khusus, tanyakan ke tenaga kesehatan. Kamu juga bisa menghubungi Quitline Kemenkes di 0-800-177-6565.'],
  [/kambuh|sempat merokok|ngerokok lagi|merokok lagi|gagal/i, 'Itu tidak menghapus usahamu. Apa yang terjadi tepat sebelum kamu merokok? Catat pemicunya, lalu kita siapkan rencana untuk lain kali.'],
  [/stres|cemas|tugas|kerja|capek|sedih|marah/i, 'Kedengarannya berat. Coba tarik napas 4 detik dan embuskan 6 detik. Setelah itu, pilih satu hal kecil yang bisa kamu selesaikan.'],
  [/teman|nongkrong|ajak|ditawari/i, 'Kamu bisa bilang, "Makasih, aku lagi berhenti." Tidak perlu menjelaskan panjang. Pegang minuman supaya tanganmu sibuk.'],
  [/herba|jamu|rempah|jahe|kunyit|kencur|temulawak|jeruk|siwak|akar manis|madu/i, 'Panduan Napas Herba ada di tab Belajar. Semuanya tanpa dibakar, hanya sebagai pendamping, dan bagian "Perhatikan" perlu dibaca dulu.'],
  [/tidur|gelisah|pusing|gejala|fokus/i, 'Gelisah, sulit fokus, atau susah tidur bisa muncul saat tubuh menyesuaikan diri. Bila mengganggu atau tidak membaik, bicarakan dengan tenaga kesehatan.'],
  [/craving|pengen|pengin|ingin (me)?rokok|dorongan|mau rokok/i, 'Dorongan itu seperti ombak: naik, lalu turun. Tunda dulu, minum air, dan pindah tempat. Tekan "Aku sedang craving" di Beranda untuk bantuan lengkap.'],
  [/makasih|terima kasih/i, 'Sama-sama! Aku senang bisa menemani.'],
];
const NAT_DEFAULT = 'Aku mendengarkan. Ceritakan sedikit lagi: apa yang sedang kamu rasakan, dan kamu sedang di mana?';
const NAT_QUICK = ['Aku lagi craving', 'Aku stres', 'Aku ditawari teman', 'Aku kambuh'];

const READY = { ragu: 'Belum yakin', timbang: 'Sedang menimbang', siap: 'Siap mulai', mulai: 'Sudah mulai' };
const PLAN_IDEAS = {
  Stres: 'Aku napas 2 menit, lalu jalan sebentar.', 'Setelah makan': 'Aku langsung sikat gigi.', Kopi: 'Aku ganti kopi dengan teh atau air putih.',
  Bosan: 'Aku kirim pesan ke Napas Buddy.', Teman: 'Aku bilang "aku lagi berhenti" dan pegang minuman.', Lainnya: 'Aku pindah tempat dan minum air.',
};

// Riwayat 14 hari dibuat relatif terhadap hari ini agar grafik selalu terisi.
function makeDemo(key) {
  const u = DEMO_USERS[key], now = new Date(), events = [], checkins = {};
  for (let d = 13; d >= 0; d--) for (let j = 0; j < (d % 3 ? 2 : 3); j++) {
    const i = events.length, t = addDays(now, -d);
    t.setHours(j === 0 ? u.peak : [8, 12, 21][(d + j) % 3], (d * 7 + j * 13) % 60);
    if (t > now) continue;
    events.push(i % 7 === 5 ? { id: 'demo' + i, type: 'alert', t: +t, wrong: i % 2 === 0 }
      : { id: 'demo' + i, type: 'craving', t: +t, score: 1 + (i * 3 + d) % 5, trigger: u.triggers[i % u.triggers.length], place: u.places[i % u.places.length], passed: i % 6 !== 4 });
  }
  const lapse = addDays(now, -u.free);
  for (let d = 1; d < u.free; d++) checkins[dayKey(addDays(now, -d))] = 'free';
  checkins[dayKey(lapse)] = 'lapse';
  return clean({ ...u, large: u.age === 'dewasa', start: dayKey(lapse), consent: { notes: true, place: true, alert: true },
    past: [{ start: dayKey(addDays(lapse, -8)), end: dayKey(lapse), days: 8 }], lapses: [+lapse], checkins, events: events.sort((a, b) => a.t - b.t),
    zones: ['Ruang tamu', 'Pos ronda'], buddy: { name: u.buddy, dummy: true }, joined: [], alert: { paired: true } });
}
