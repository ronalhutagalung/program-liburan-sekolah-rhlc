# program-liburan-sekolah-rhlc

Prototype (dummy) aplikasi **menu program event liburan sekolah** yang merekomendasikan program berdasarkan jenjang sekolah anak (SD 1–3, SD 4–6, SMP, SMA), minat, budget, durasi, dan format.

> ⚠️ Semua data program, harga, dan kuota di `public/js/data.js` **fiktif**.

## Menjalankan
Tanpa build, tanpa dependensi. Buka `public/index.html` langsung di browser, atau:

```bash
python3 -m http.server 8000 -d public
```

lalu buka http://localhost:8000.

## Struktur
| File | Isi |
|---|---|
| `public/index.html` | Halaman utama |
| `public/css/style.css` | Tampilan (responsif) |
| `public/js/data.js` | Data dummy: jenjang, kategori minat, 16 program |
| `public/js/recommender.js` | Logika rekomendasi (bisa diuji di Node) |
| `public/js/app.js` | Interaksi UI |
| `wrangler.jsonc` | Konfigurasi Cloudflare Workers (static assets dari `public/`) |
| `tests/recommender.test.js` | Tes logika: `node tests/recommender.test.js` |

## Cara rekomendasi bekerja
1. **Filter wajib:** program harus cocok dengan jenjang. Program di atas budget/durasi disembunyikan, dan jumlahnya ditampilkan.
2. **Skor:** jenjang utama +40 (jenjang cocok tapi bukan target utama +25), tiap minat yang cocok +20 (maks +40), format sesuai ±10.
3. **Urutan:** skor tertinggi, lalu harga termurah.

Bobot ini tebakan awal, bukan hasil data — perlu dikalibrasi dengan data pendaftaran/feedback nyata.
