// Mesin rekomendasi sederhana berbasis aturan (rule-based scoring).
// Bisa dipakai di browser (global) maupun Node (module.exports) untuk pengujian.

function rekomendasikan(programList, pref) {
  const { jenjang, minat = [], budgetMaks = null, durasiMaks = null, format = "semua" } = pref;
  const hasil = [];
  const tersaring = { budget: 0, durasi: 0 };

  for (const p of programList) {
    // 1) Filter keras: jenjang wajib cocok.
    if (!p.jenjang.includes(jenjang)) continue;

    // 2) Filter keras: budget & durasi (dicatat supaya pengguna tahu ada yang tersembunyi).
    if (budgetMaks !== null && p.harga > budgetMaks) { tersaring.budget++; continue; }
    if (durasiMaks !== null && p.durasiHari > durasiMaks) { tersaring.durasi++; continue; }

    let skor = 0;
    const alasan = [];

    // 3) Kecocokan jenjang.
    if (p.utama === jenjang) { skor += 40; alasan.push("Dirancang khusus untuk jenjang ini"); }
    else { skor += 25; alasan.push("Cocok untuk jenjang ini"); }

    // 4) Kecocokan minat.
    const minatCocok = p.minat.filter((m) => minat.includes(m));
    if (minat.length > 0) {
      skor += Math.min(minatCocok.length * 20, 40);
      if (minatCocok.length > 0) alasan.push(`Sesuai minat: ${minatCocok.length} kategori`);
    }

    // 5) Preferensi format.
    if (format !== "semua") {
      if (p.format === format || p.format === "hybrid") { skor += 10; alasan.push(`Format ${p.format}`); }
      else skor -= 10;
    }

    hasil.push({ ...p, skor, alasan, minatCocok });
  }

  // Urutkan: skor tertinggi dulu, lalu harga termurah sebagai penentu seri.
  hasil.sort((a, b) => b.skor - a.skor || a.harga - b.harga);
  return { hasil, tersaring };
}

if (typeof module !== "undefined") module.exports = { rekomendasikan };
