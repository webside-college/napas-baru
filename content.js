// Semua teks dan pengaturan yang mudah diganti ada di file ini.
const CONFIG = {
  groupUrl: '',          // isi dengan tautan undangan grup WhatsApp resmi bila sudah ada
  highCraving: 4,        // skor 4-5 dianggap tinggi: tawarkan Napas Buddy
  alertGapMinutes: 30,   // jeda minimal antarpesan Napas Alert
};

const FOUNDERS = {
  photos: ['assets/founder-1.webp', 'assets/founder-2.webp', 'assets/founder-3.webp'],
  // Urutan nama sama dengan urutan foto, dari kiri ke kanan.
  names: ['Ghaitsa Rahman Karim', 'Fanny Syifa Aulia', 'Hanindhia Adzkiya Muthi'],
};

const AGES = {
  remaja: 'Remaja (10–17 tahun)',
  muda: 'Dewasa muda (18–25 tahun)',
  dewasa: 'Dewasa (26 tahun ke atas)',
};
const TARGETS = [3, 7, 14, 30, 60, 90];
const TRIGGERS = ['Stres', 'Setelah makan', 'Kopi', 'Bosan', 'Teman', 'Lainnya'];
const PLACES = ['Rumah', 'Kantor', 'Sekolah/kampus', 'Di jalan', 'Tempat nongkrong'];

const ALERT_MESSAGES = {
  remaja: ['Eh, tarik napas dulu yuk. Kamu nggak harus ikut-ikutan.', 'Dorongan ini bakal lewat. Coba jalan sebentar, ya.'],
  muda: ['Lagi penat? Tarik napas dalam, lepaskan pelan-pelan.', 'Tunda beberapa menit dulu. Dorongan ini akan mereda.'],
  dewasa: ['Tarik napas dulu. Ingat alasan Anda berhenti.', 'Keluarga menunggu Anda pulang dengan napas yang lega.'],
};

const DISTRACTIONS = [
  'Minum segelas air putih pelan-pelan',
  'Pindah tempat atau jalan kaki sebentar',
  'Sikat gigi atau kunyah siwak',
  'Kirim pesan ke satu orang yang kamu percaya',
  'Sibukkan tangan: cuci piring, menggambar, atau merapikan meja',
];

const CIRCLE_TOPICS = ['Mengenali pemicu stres', 'Menolak ajakan tanpa merusak pertemanan', 'Setelah makan, lalu apa?', 'Bangkit setelah kambuh'];

// Peringatan jahe dan kunyit merujuk NCCIH; temulawak merujuk rancangan monografi EMA; kencur merujuk Alodokter.
// Tidak ada takaran karena perlu ditinjau tenaga kesehatan.
const HERBS = [
  { art: 'jahe', jamu: true, name: 'Jahe', serve: 'Wedang jahe', look: 'Rimpang bercabang seperti jari yang gemuk. Kulitnya krem kecokelatan, bagian dalamnya kuning pucat dan berserat. Aromanya tajam, rasanya pedas hangat.', form: 'Irisan atau jahe geprek yang diseduh hangat.', role: 'Rasa hangatnya mengalihkan mulut saat ingin merokok.', care: ['Bisa menimbulkan perut tidak nyaman, panas di dada, diare, atau iritasi mulut.', 'Tanyakan dulu ke dokter bila minum obat rutin, terutama pengencer darah.', 'Saat hamil, konsultasikan dulu ke dokter atau bidan.'] },
  { art: 'kunyit', jamu: true, name: 'Kunyit', serve: 'Jamu kunyit asam', look: 'Rimpang ramping memanjang. Kulitnya cokelat jingga, bagian dalamnya oranye terang dan mudah menodai tangan. Rasanya agak pahit.', form: 'Direbus bersama asam jawa, lalu disaring dan diminum.', role: 'Minuman asam segar sebagai pengganti jeda merokok.', care: ['Hindari suplemen kunyit saat hamil kecuali disetujui dokter.', 'Cedera hati pernah dilaporkan, terutama pada suplemen berdaya serap tinggi. Hindari bila punya penyakit hati.', 'Berhenti dan periksa ke dokter bila urine menjadi gelap atau kulit dan mata menguning.'] },
  { art: 'kencur', jamu: true, name: 'Kencur', serve: 'Jamu beras kencur', look: 'Rimpang kecil membulat dan bergerombol. Kulitnya cokelat, bagian dalamnya putih dan renyah. Aromanya khas dan kuat.', form: 'Dihaluskan bersama beras, lalu disaring menjadi minuman.', role: 'Rasa dan aromanya kuat, cocok sebagai pengalih setelah makan.', care: ['Bisa menimbulkan nyeri perut, diare, sendawa, atau rasa panas di dada.', 'Keamanannya bagi ibu hamil dan menyusui belum cukup teruji. Tanyakan dulu ke dokter.', 'Beras kencur sering diberi gula. Hati-hati bila punya diabetes.'] },
  { art: 'temulawak', jamu: true, name: 'Temulawak', serve: 'Seduhan temulawak', look: 'Rimpang besar berbentuk bulat telur dengan garis melingkar. Kulitnya kuning kecokelatan, bagian dalamnya kuning jingga. Rasanya pahit.', form: 'Irisan yang direbus, lalu disaring dan diminum hangat.', role: 'Rasa pahit hangatnya memberi jeda dari kebiasaan merokok.', care: ['Hindari bila punya batu empedu, sumbatan saluran empedu, atau penyakit hati.', 'Hanya untuk orang dewasa.', 'Tanyakan dulu ke dokter bila hamil, menyusui, atau minum obat rutin.'] },
  { art: 'jeruk', name: 'Aroma jeruk', serve: 'Dihirup', look: 'Buah bulat berkulit jingga. Minyak atsirinya berasal dari kulit buah.', form: 'Dihirup dari diffuser atau inhaler aromaterapi.', role: 'Membantu suasana lebih rileks saat cemas.', care: ['Bukti yang dirujuk berasal dari uji pada tikus.', 'Jangan menelan minyak atsiri.', 'Hindari bila memicu asma.'] },
  { art: 'lada', name: 'Aroma lada hitam', serve: 'Dihirup', look: 'Butiran bulat kecil, hitam, dan berkerut. Aromanya tajam.', form: 'Dihirup dari inhaler aromaterapi.', role: 'Memberi sensasi hangat yang mirip isapan, tanpa asap.', care: ['Dapat mengiritasi saluran napas.', 'Hindari bila punya asma.', 'Jangan dipakai dengan vape.'] },
  { art: 'siwak', name: 'Siwak', serve: 'Dikunyah', look: 'Batang kayu kecil berwarna cokelat. Ujungnya berserat seperti sikat setelah dikunyah.', form: 'Dikunyah atau digosokkan pada gigi.', role: 'Mengalihkan dorongan oral sekaligus menjaga kebersihan mulut.', care: ['Gosok perlahan agar gusi tidak terluka.'] },
  { art: 'nipis', name: 'Jeruk nipis', serve: 'Campuran minuman', look: 'Buah bulat kecil berkulit hijau tipis. Airnya sangat asam.', form: 'Diperas ke dalam air minum.', role: 'Memberi rasa segar di mulut.', care: ['Asam dapat memicu keluhan lambung.', 'Asam juga dapat mengikis enamel gigi.'] },
  { art: 'cengkih', name: 'Cengkih dan kemangi', serve: 'Seduhan', look: 'Cengkih berbentuk seperti paku kecil cokelat tua. Kemangi berdaun hijau kecil dan harum.', form: 'Diseduh dengan air hangat.', role: 'Aroma dan rasa kuat sebagai pengalih dorongan oral.', care: ['Jangan dibakar.', 'Minyak cengkih pekat tidak untuk ditelan.'] },
  { art: 'akar', name: 'Akar manis', serve: 'Dikunyah', look: 'Batang akar cokelat berserat dengan bagian dalam kekuningan. Rasanya manis.', form: 'Potongan batang yang dikunyah.', role: 'Pengalih dorongan oral.', care: ['Dapat menaikkan tekanan darah dan menurunkan kalium.', 'Hindari bila hipertensi, sakit jantung atau ginjal, hamil, atau minum obat rutin.'] },
  { art: 'madu', name: 'Madu dan habbatussauda', serve: 'Campuran minuman', look: 'Madu berupa cairan kental keemasan. Habbatussauda berupa biji hitam kecil.', form: 'Sirup atau campuran minuman.', role: 'Pendamping rasa yang menenangkan tenggorokan.', care: ['Tinggi gula, jadi hati-hati bila punya diabetes.', 'Madu tidak untuk bayi di bawah 1 tahun.'] },
];

const LESSONS = [
  { title: 'Craving itu seperti ombak', body: 'Dorongan merokok naik, memuncak, lalu turun. Kamu tidak harus melawannya. Amati saja rasanya di tubuh sambil bernapas pelan sampai mereda. Cara ini disebut urge surfing.' },
  { title: 'Kenapa aku gelisah setelah berhenti?', body: 'Tubuh sedang menyesuaikan diri tanpa nikotin. Mudah marah, sulit fokus, dan susah tidur bisa muncul, terutama di awal. Bila terasa berat, konseling dan terapi berhenti merokok dari tenaga kesehatan dapat membantu.' },
  { title: 'Kalau kambuh, apa artinya gagal?', body: 'Tidak. Kambuh memberi petunjuk tentang situasi yang perlu disiapkan. Catat pemicunya, hubungi pendamping, lalu mulai lagi. Riwayatmu tetap tersimpan.' },
  { title: 'Rokok herbal juga berasap', body: 'Rokok herbal yang dibakar tetap menghasilkan tar, karbon monoksida, dan partikel halus. Karena itu, Napas Herba hanya memakai cara tanpa pembakaran.' },
  { title: 'Menjaga orang di sekitar', body: 'Tidak ada tingkat paparan asap rokok yang aman. Menyepakati ruang bebas asap di rumah atau tempat kumpul membantu melindungi orang lain.' },
];
