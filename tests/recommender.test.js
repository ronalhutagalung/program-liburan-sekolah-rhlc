// Jalankan: node tests/recommender.test.js
const assert = require("assert");
const fs = require("fs");
const vm = require("vm");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + "/../public/js/data.js", "utf8") + ";this.PROGRAM=PROGRAM;this.JENJANG=JENJANG;", ctx);
const { rekomendasikan } = require("../public/js/recommender.js");
const { PROGRAM, JENJANG } = ctx;

// Setiap jenjang punya minimal 1 program, dan semua hasil sesuai jenjang.
for (const j of Object.keys(JENJANG)) {
  const { hasil } = rekomendasikan(PROGRAM, { jenjang: j });
  assert(hasil.length > 0, `jenjang ${j} kosong`);
  assert(hasil.every((p) => p.jenjang.includes(j)), `jenjang ${j} bocor`);
}

// Program SMA tidak pernah muncul untuk SD kelas 1-3.
assert(!rekomendasikan(PROGRAM, { jenjang: "sd-bawah" }).hasil.some((p) => p.id === "p12"));

// Minat menaikkan peringkat.
const tek = rekomendasikan(PROGRAM, { jenjang: "sma", minat: ["teknologi"] }).hasil;
assert(tek[0].minat.includes("teknologi"), "minat teknologi tidak di peringkat atas");

// Filter budget dihitung.
const b = rekomendasikan(PROGRAM, { jenjang: "smp", budgetMaks: 500000 });
assert(b.hasil.every((p) => p.harga <= 500000));
assert(b.tersaring.budget > 0);

// Referensi integritas data: utama harus termasuk di jenjang.
for (const p of PROGRAM) assert(p.jenjang.includes(p.utama), `${p.id} utama tidak valid`);

console.log("Semua tes lulus ✔");
