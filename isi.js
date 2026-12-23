/* ISI.JS — SEMUA TULISAN DAN FOTO ADA DI SINI.
   Ganti teks di antara tanda kutip, simpan, lalu buka ulang index.html.
   File lain tidak perlu disentuh. */

const ISI = {
  dari: 'Shintya',
  untuk: 'Tuadi',
  jadian: '2023-12-28',      // tahun-bulan-tanggal, dipakai untuk kunci dan penghitung waktu

  // Taruh file lagu (mp3) di folder yang sama, lalu tulis namanya di sini, misal: 'lagu.mp3'
  // Kalau kosong, yang diputar melodi kotak musik bawaan.
  lagu: '',

  // file: nama foto di folder img | tgl: tanggal foto (boleh dihapus) | pos: bagian foto yang ditampilkan saat dipotong
  foto: [
    { file: 'duajari', tgl: '2024-01-03', pos: '50% 5%', judul: 'Dua jari buat kita', catatan: 'Satu untuk kamu, satu untuk aku.' },
    { file: 'iseng', tgl: '2024-01-09', pos: '50% 38%', judul: 'Lagi iseng', catatan: 'Sama kamu, aku bebas jadi diri sendiri.' },
    { file: 'redup', tgl: '2024-01-09', pos: '50% 75%', judul: 'Lampu redup, duduk berdua', catatan: 'Gelap-gelapan pun senyumnya tetap kelihatan.' },
    { file: 'sandar', tgl: '2024-01-14', pos: '50% 10%', judul: 'Nyender sebentar', catatan: 'Tempat paling nyaman buat istirahat.' },
    { file: 'kelapa', tgl: '2024-01-17', pos: '50% 45%', judul: 'Di bawah pohon kelapa', catatan: 'Anginnya sejuk, yang duduk di sebelah lebih sejuk lagi.' },
    { file: 'cahaya', tgl: '2024-01-29', pos: '50% 55%', judul: 'Kena cahaya sore', catatan: 'Mataharinya bagus, tapi aku lebih suka yang di sebelahku.' },
    { file: 'saung', tgl: '2024-01-31', pos: '50% 65%', judul: 'Kamu serius, aku dua jari', catatan: 'Yang satu serius, yang satu nyengir. Imbang.' },
    { file: 'cubit', tgl: '2024-02-05', pos: '50% 42%', judul: 'Cubit pipi sendiri', catatan: 'Merem bareng, cubit pipi bareng. Kompaknya kebangetan.' },
    { file: 'bangkuhati', tgl: '2024-02-29', pos: '50% 8%', judul: 'Bangku hati di tepi sawah', catatan: 'Bangkunya sudah berbentuk hati, tapi yang bikin hangat tetap rangkulan kamu.' },
    { file: 'malam', tgl: '2024-02-29', pos: '54% 50%', judul: 'Jaket hitam berdua', catatan: 'Masih di hari yang sama dengan foto bangku hati. Harinya panjang, senyumnya juga.' },
    { file: 'kampus', tgl: '2024-03-22', pos: '50% 38%', judul: 'Senyum dan manyun', catatan: 'Yang satu senyum manis, yang satu manyun. Tetap serasi.' },
    { file: 'pura', tgl: '2024-03-23', pos: '50% 62%', judul: 'Sembahyang bareng', catatan: 'Terima kasih sudah selalu ada di doaku.' },
    { file: 'gapura', tgl: '2024-03-23', pos: '50% 88%', judul: 'Gandengan di depan candi bentar', catatan: 'Lihat tanganku. Nggak mau lepas.' },
    { file: 'besakih', tgl: '2024-03-29', pos: '50% 100%', judul: 'Berdua di Besakih', catatan: 'Rapi, kompak pakai putih, dan nggak lupa senyum.' },
    { file: 'endek', tgl: '2024-04-10', pos: '50% 100%', judul: 'Kompak pakai endek', catatan: 'Ada mawar kecil di kursi belakang. Kamu sadar nggak?' },
    { file: 'studio', tgl: '2024-05-01', pos: '50% 62%', judul: 'Tatap-tatapan di kotak biru', catatan: 'Kalau ditanya aku lihat apa, jawabannya ada di foto ini.' },
    { file: 'almamater', tgl: '2024-05-19', pos: '50% 92%', judul: 'Merah almamater', catatan: 'Satu kampus, satu perjuangan, satu tujuan.' },
    { file: 'hati', tgl: '2024-05-26', pos: '61% 50%', judul: 'Tangan kita jadi hati', catatan: 'Setengah hati dari kamu, setengah lagi dari aku.' },
    { file: 'piknik', tgl: '2024-05-26', pos: '36% 50%', judul: 'Gaya andalan masing-masing', catatan: 'Aku senyum lebar, kamu sok misterius. Pas banget, kan?' },
    { file: 'danau', tgl: '2024-06-17', pos: '50% 100%', judul: 'Ketawa di tepi danau', catatan: 'Pemandangannya indah, tapi kita malah saling lihat.' },
    { file: 'kondangan', pos: '50% 78%', judul: 'Rapi berdua', catatan: 'Semoga suatu hari nanti giliran foto kita yang dipajang.' },
    { file: 'kafe', pos: '50% 78%', judul: 'Berdua di kafe', catatan: 'Duduk sebelahan begini saja sudah cukup buat aku.' }
  ],

  // Kalau tanggal yang diputar di awal masih salah
  salah: ['Hmm, itu tanggal jadian sama siapa?', 'Belum tepat. Roketnya ngambek.', 'Petunjuk: empat hari sebelum tahun baru 2024.', 'Oke deh, aku bisikin: 28 Desember 2023.'],

  // Kertas di dalam toples bintang
  alasan: [
    'Karena kamu menerima kekuranganku tanpa bikin aku merasa kurang.',
    'Karena senyum kamu bisa memperbaiki hariku.',
    'Karena kamu tetap tinggal waktu keadaannya lagi susah.',
    'Karena sama kamu aku bisa konyol tanpa malu.',
    'Karena kamu teman berjuang, bukan cuma teman senang-senang.',
    'Karena rangkulan kamu rasanya seperti pulang.',
    'Karena kita melewati skripsi bareng dan masih saling sayang.',
    'Karena kamu bikin hal sederhana jadi kenangan.',
    'Karena masa depan kelihatan lebih indah kalau ada kamunya.',
    'Karena diam berdua sama kamu pun rasanya ramai.',
    'Karena kamu bikin aku pengen jadi orang yang lebih baik.',
    'Karena tangan kamu pas banget sama tanganku.',
    'Karena kamu orang pertama yang mau aku kabari soal apa pun.',
    'Karena capekku berkurang setengah kalau ceritanya ke kamu.',
    'Karena kamu kelihatan serius, padahal aslinya lucu.',
    'Karena kamu nggak pernah menyuruh aku jadi orang lain.',
    'Karena kamu sabar difoto berkali-kali sampai aku puas.',
    'Karena tiap lihat kamu, aku masih deg-degan.',
    'Karena tiga tahun sama kamu rasanya masih kurang.',
    'Karena kamu itu kamu, Tuadi. Itu saja sudah cukup.'
  ],

  // Jungkat-jungkit: s = reaksi kalau pilih Shintya, t = reaksi kalau pilih Tuadi
  siapa: [
    { tanya: 'Siapa yang lebih sering bilang "terserah"?', s: 'Iya deh. Tapi terserahku itu ada jawabannya.', t: 'Nah, kan! Lain kali jawab yang jelas, ya.' },
    { tanya: 'Siapa yang siap-siapnya lebih lama?', s: 'Kan biar cantik di foto kita.', t: 'Tumben ngaku.' },
    { tanya: 'Siapa yang lebih gampang ketiduran waktu chatan?', s: 'Itu bukan ketiduran, itu nyaman.', t: 'Pantes balasannya besok pagi.' },
    { tanya: 'Siapa yang lebih gampang ngambek?', s: 'Aku nggak ngambek. Cuma diam.', t: 'Sini, aku peluk dulu.' },
    { tanya: 'Siapa yang lebih cepat minta maaf?', s: 'Karena aku kangen duluan.', t: 'Makasih ya, itu bikin aku luluh.' },
    { tanya: 'Siapa yang lebih jago gaya di depan kamera?', s: 'Dua jari dan manyun itu seni.', t: 'Gaya telunjuk di bibir itu memang juara.' },
    { tanya: 'Terakhir. Siapa yang paling sayang?', s: 'Sama berat!', t: 'Sama berat!' }
  ],

  // Yang diucapkan karakternya kalau diketuk: s = Shintya, t = Tuadi
  celoteh: {
    s: ['Hehe, geli.', 'Aku sudah dandan dari tadi, lho.', 'Fotoin aku, dong. Sekali lagi. Sekali lagi.', 'Kamu lapar nggak? Aku lapar.', 'Sayang kamu, banyak-banyak.'],
    t: ['Siap, komandan.', 'Aku yang nyetir, kamu yang pilih lagu.', 'Habis ini makan, yuk.', 'Aku senyum, kok. Ini senyum.', 'Aku juga sayang kamu.']
  },

  // Catatan revisi yang diketuk sampai habis
  revisi: ['Margin kurang 1 mm', 'Typo di halaman 12', 'Tolong dipersingkat', 'Tolong diperpanjang', 'Sumbernya mana?', 'Judulnya diganti, ya', 'Judulnya balik ke yang awal saja', 'Daftar pustaka belum urut', 'Gambar 3 kurang jelas', 'Kesimpulan diperkuat lagi', 'Spasinya dirapikan', 'Sedikit lagi, semangat!'],

  // Kartu gosok
  voucher: [
    { judul: 'Peluk tanpa batas waktu', isi: 'Berlaku selamanya. Tidak bisa dipindahtangankan.' },
    { judul: 'Kencan, kamu yang pilih tempatnya', isi: 'Aku ikut ke mana saja, asal boleh foto dulu.' },
    { judul: 'Satu hari bebas ngambek', isi: 'Dari aku, khusus buat kamu.' }
  ],

  surat: [
    'Untuk Tuadi, ayangku.',
    'Happy anniversary yang ke-3 tahun, ayangg.',
    'Kalau dipikir-pikir, cepat banget ya. Rasanya baru kemarin kita pertama kali ketemu, lalu pelan-pelan saling jatuh cinta. Tanggal 28 Desember 2023 kita mulai jalan berdua, dan sampai hari ini aku masih bersyukur kita memilih satu sama lain.',
    'Tiga tahun ini nggak selalu gampang. Suka, duka, susah, senang, bahagia, semuanya kita lewati bersama. Ada hari yang isinya ketawa terus, ada juga hari yang bikin kita capek. Dari situ aku belajar kalau sayang itu bukan cuma soal hari yang enak. Sayang itu juga soal tetap tinggal, tetap ngobrol, dan tetap menggenggam tangan waktu keadaannya lagi berat.',
    'Makasih ya, kamu sudah menerima aku dengan semua kekuranganku. Aku tahu aku nggak sempurna, dan kamu nggak pernah minta aku jadi sempurna. Aku juga sayang kamu seutuhnya, kurang dan lebihnya. Buat aku, kita nggak harus sempurna. Cukup saling jaga.',
    'Kemarin kita baru saja melewati seminar dan skripsi bersama. Capeknya, deg-degannya, sampai leganya, semua terasa lebih ringan karena ada kamu di sebelahku. Aku bangga banget sama kamu. Aku juga bangga sama kita.',
    'Sekarang tinggal selangkah lagi menuju wisuda. Aku sudah membayangkan kita berdiri sebelahan pakai toga, senyum lebar, lalu bilang, "akhirnya, kita sampai juga." Setelah itu, ayo kita bangun masa depan kita yang indah. Nggak perlu buru-buru, yang penting berdua.',
    'Kalau nanti jalannya susah lagi, ingat ya, kita sudah pernah melewati banyak hal dan kita masih di sini. Jadi tetap di sini sama aku, untuk tahun keempat, kelima, dan seterusnya.',
    'Selamat tiga tahun, Tuadi. Aku sayang kamu, hari ini, besok, dan di semua hari setelahnya.',
    'Peluk dari aku,\nShintya'
  ],

  // Tulisan di lampion yang terbang di bagian akhir
  harapan: ['Wisuda bareng, foto pakai toga berdua', 'Tetap saling menerima, kurang dan lebihnya', 'Pelan-pelan membangun masa depan kita', 'Sehat, kuat, dan tetap saling jaga'],

  // Cerita penutup di tiap perhentian
  cerita: {
    ketemu: { judul: 'Dan di situ, semuanya dimulai', isi: 'Dari satu pertemuan, jadi saling cari. Dari saling cari, jadi saling jatuh cinta. Lalu 28 Desember 2023 datang, dan kita resmi jadi kita.', foto: ['duajari', 'bangkuhati'] },
    kamera: { judul: 'Albumnya belum penuh', isi: 'Dua puluh dua foto, dan aku masih mau nambah. Tahun depan kita cetak lebih banyak lagi, ya.', foto: ['cubit', 'studio'] },
    toples: { judul: 'Toplesnya kecil, sayangnya nggak', isi: 'Dua puluh alasan itu cuma yang muat ditulis. Sisanya aku tunjukkan tiap hari.', foto: ['hati', 'danau'] },
    kepingan: { judul: 'Nggak ada keping yang utuh sendirian', isi: 'Ada yang bolong, ada yang menonjol. Kurangku ketemu lebihmu, kurangmu ketemu lebihku. Makanya kita pas.', foto: ['bangkuhati'] },
    jungkat: { judul: 'Sama berat, selalu', isi: 'Kadang aku yang di bawah, kadang kamu. Tapi kalau soal sayang, jungkat-jungkitnya selalu seimbang.', foto: ['saung', 'piknik'] },
    terbang: { judul: 'Kita sampai, berdua', isi: 'Ada awan galak, ada batu nyasar. Selama satu roket sama kamu, aku nggak takut nabrak.', foto: ['kelapa', 'cahaya'] },
    revisi: { judul: 'Seminar lewat, skripsi lewat', isi: 'Capeknya bareng, leganya juga bareng. Selangkah lagi wisuda. Bingkai ini sengaja aku kosongkan untuk foto toga kita.', foto: ['almamater', 'wisuda'] },
    gosok: { judul: 'Vouchernya jangan sampai hilang', isi: 'Screenshot dulu biar aman. Penukarannya gampang, tinggal tunjukkan ke Shintya.', foto: ['iseng', 'kampus'] },
    surat: { judul: 'Suratnya aku simpan di sini', isi: 'Kalau suatu hari kamu butuh diingatkan, tinggal terbang ke planet ini lagi.', foto: ['kafe', 'kondangan'] }
  },

  akhir: { judul: 'Selamat tiga tahun, Tuadi', isi: 'Tiga putaran selesai. Putaran keempat dimulai sekarang, masih satu roket sama aku.' }
};
