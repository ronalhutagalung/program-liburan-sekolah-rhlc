// DATA DUMMY — semua program, harga, dan jadwal di bawah ini fiktif.
// Ganti dengan data asli sebelum dipakai untuk publik.

const JENJANG = {
  "sd-bawah": { label: "SD Kelas 1–3", usia: "6–9 th" },
  "sd-atas": { label: "SD Kelas 4–6", usia: "9–12 th" },
  smp: { label: "SMP", usia: "12–15 th" },
  sma: { label: "SMA", usia: "15–18 th" },
};

const MINAT = {
  sains: "Sains & Eksperimen",
  teknologi: "Teknologi & Coding",
  seni: "Seni & Kreativitas",
  olahraga: "Olahraga & Outdoor",
  bahasa: "Bahasa & Komunikasi",
  karakter: "Karakter & Kepemimpinan",
  wirausaha: "Wirausaha & Keuangan",
};

// jenjang: daftar jenjang yang cocok. "utama" = jenjang paling ideal (bobot lebih besar).
const PROGRAM = [
  {
    id: "p01", nama: "Little Scientist Lab", minat: ["sains"],
    jenjang: ["sd-bawah", "sd-atas"], utama: "sd-bawah",
    durasiHari: 3, harga: 350000, format: "offline", kuota: 20,
    deskripsi: "Eksperimen sederhana: gunung meletus mini, slime, dan pelangi di gelas.",
    hasil: "Anak membawa pulang 3 hasil eksperimen + lembar observasi.",
  },
  {
    id: "p02", nama: "Dongeng & Panggung Boneka", minat: ["bahasa", "seni"],
    jenjang: ["sd-bawah"], utama: "sd-bawah",
    durasiHari: 2, harga: 250000, format: "offline", kuota: 15,
    deskripsi: "Membuat boneka kaus kaki lalu tampil mendongeng di depan orang tua.",
    hasil: "Pertunjukan mini di hari terakhir.",
  },
  {
    id: "p03", nama: "Mini Olympic Fun Day", minat: ["olahraga", "karakter"],
    jenjang: ["sd-bawah", "sd-atas"], utama: "sd-bawah",
    durasiHari: 1, harga: 150000, format: "offline", kuota: 40,
    deskripsi: "Lomba estafet, tarik tambang, dan permainan tradisional berkelompok.",
    hasil: "Medali partisipasi untuk semua anak.",
  },
  {
    id: "p04", nama: "Coding Pertama dengan Scratch", minat: ["teknologi"],
    jenjang: ["sd-atas", "smp"], utama: "sd-atas",
    durasiHari: 5, harga: 600000, format: "hybrid", kuota: 16,
    deskripsi: "Membuat game sederhana berbasis blok, tanpa perlu bisa mengetik kode.",
    hasil: "1 game buatan sendiri yang bisa dibagikan ke keluarga.",
  },
  {
    id: "p05", nama: "Junior Robotik", minat: ["teknologi", "sains"],
    jenjang: ["sd-atas", "smp"], utama: "smp",
    durasiHari: 5, harga: 950000, format: "offline", kuota: 12,
    deskripsi: "Merakit robot line follower dan memprogram sensornya.",
    hasil: "Robot rakitan + sertifikat.",
  },
  {
    id: "p06", nama: "Kemah Ceria 2H1M", minat: ["olahraga", "karakter"],
    jenjang: ["sd-atas", "smp"], utama: "sd-atas",
    durasiHari: 2, harga: 750000, format: "offline", kuota: 30,
    deskripsi: "Mendirikan tenda, jelajah alam, api unggun, dan tugas regu.",
    hasil: "Latihan mandiri jauh dari orang tua satu malam.",
  },
  {
    id: "p07", nama: "Komik & Ilustrasi Digital", minat: ["seni", "teknologi"],
    jenjang: ["sd-atas", "smp", "sma"], utama: "smp",
    durasiHari: 4, harga: 550000, format: "online", kuota: 25,
    deskripsi: "Dari sketsa karakter sampai komik 4 panel di tablet atau HP.",
    hasil: "Komik 4 panel karya sendiri.",
  },
  {
    id: "p08", nama: "English Speaking Camp", minat: ["bahasa"],
    jenjang: ["smp", "sma"], utama: "smp",
    durasiHari: 5, harga: 700000, format: "offline", kuota: 20,
    deskripsi: "Role-play, mini debat, dan presentasi singkat dalam bahasa Inggris.",
    hasil: "Video presentasi 2 menit sebagai portofolio.",
  },
  {
    id: "p09", nama: "Bazar Cilik: Belajar Jualan", minat: ["wirausaha"],
    jenjang: ["sd-atas", "smp"], utama: "sd-atas",
    durasiHari: 3, harga: 300000, format: "offline", kuota: 24,
    deskripsi: "Menghitung modal, membuat produk sederhana, lalu berjualan di bazar.",
    hasil: "Catatan untung-rugi dari penjualan nyata.",
  },
  {
    id: "p10", nama: "Konten Kreator Bertanggung Jawab", minat: ["teknologi", "bahasa"],
    jenjang: ["smp", "sma"], utama: "sma",
    durasiHari: 3, harga: 500000, format: "hybrid", kuota: 20,
    deskripsi: "Menulis naskah, merekam, menyunting video pendek, plus etika & keamanan digital.",
    hasil: "1 video pendek siap unggah.",
  },
  {
    id: "p11", nama: "Leadership Bootcamp", minat: ["karakter"],
    jenjang: ["smp", "sma"], utama: "sma",
    durasiHari: 3, harga: 850000, format: "offline", kuota: 30,
    deskripsi: "Simulasi proyek tim, public speaking, dan refleksi diri.",
    hasil: "Rencana aksi pribadi + umpan balik dari mentor.",
  },
  {
    id: "p12", nama: "Python untuk Pemula", minat: ["teknologi"],
    jenjang: ["sma"], utama: "sma",
    durasiHari: 5, harga: 900000, format: "online", kuota: 20,
    deskripsi: "Dasar pemrograman Python sampai membuat program kuis sederhana.",
    hasil: "Program kuis buatan sendiri di GitHub.",
  },
  {
    id: "p13", nama: "Eksplorasi Jurusan & Karier", minat: ["karakter", "bahasa"],
    jenjang: ["sma"], utama: "sma",
    durasiHari: 2, harga: 400000, format: "hybrid", kuota: 40,
    deskripsi: "Tes minat bakat, sesi bersama mahasiswa dan profesional, kunjungan kampus.",
    hasil: "Peta pilihan jurusan pribadi.",
  },
  {
    id: "p14", nama: "Startup Weekend Pelajar", minat: ["wirausaha", "teknologi"],
    jenjang: ["sma"], utama: "sma",
    durasiHari: 3, harga: 650000, format: "offline", kuota: 30,
    deskripsi: "Dari ide ke pitch dalam 3 hari, dinilai juri.",
    hasil: "Pitch deck + pengalaman presentasi ke juri.",
  },
  {
    id: "p15", nama: "Fotografi Alam & Kota", minat: ["seni", "olahraga"],
    jenjang: ["smp", "sma"], utama: "smp",
    durasiHari: 2, harga: 450000, format: "offline", kuota: 15,
    deskripsi: "Hunting foto pakai HP: komposisi, cahaya, dan bercerita lewat gambar.",
    hasil: "Pameran 5 foto terbaik.",
  },
  {
    id: "p16", nama: "Melukis & Kolase Ceria", minat: ["seni"],
    jenjang: ["sd-bawah", "sd-atas"], utama: "sd-bawah",
    durasiHari: 2, harga: 200000, format: "offline", kuota: 20,
    deskripsi: "Cat air, finger painting, dan kolase dari bahan bekas.",
    hasil: "2 karya bingkai siap pajang.",
  },
];
