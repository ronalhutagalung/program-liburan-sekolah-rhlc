(function () {
  const $ = (s) => document.querySelector(s);
  const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
  const state = { jenjang: null, minat: new Set() };

  // Render pilihan jenjang
  $("#jenjang").innerHTML = Object.entries(JENJANG).map(([k, v]) =>
    `<button type="button" class="chip jenjang" data-k="${k}">
       <strong>${v.label}</strong><small>${v.usia}</small></button>`).join("");

  // Render pilihan minat
  $("#minat").innerHTML = Object.entries(MINAT).map(([k, v]) =>
    `<button type="button" class="chip minat" data-k="${k}">${v}</button>`).join("");

  $("#jenjang").addEventListener("click", (e) => {
    const b = e.target.closest(".jenjang"); if (!b) return;
    state.jenjang = b.dataset.k;
    document.querySelectorAll(".jenjang").forEach((x) => x.classList.toggle("aktif", x === b));
    render();
  });

  $("#minat").addEventListener("click", (e) => {
    const b = e.target.closest(".minat"); if (!b) return;
    const k = b.dataset.k;
    state.minat.has(k) ? state.minat.delete(k) : state.minat.add(k);
    b.classList.toggle("aktif");
    render();
  });

  ["#budget", "#durasi", "#format"].forEach((id) => $(id).addEventListener("change", render));

  function render() {
    const out = $("#hasil");
    if (!state.jenjang) {
      out.innerHTML = `<p class="kosong">Pilih jenjang sekolah dulu untuk melihat rekomendasi.</p>`;
      return;
    }
    const budget = $("#budget").value; const durasi = $("#durasi").value;
    const { hasil, tersaring } = rekomendasikan(PROGRAM, {
      jenjang: state.jenjang,
      minat: [...state.minat],
      budgetMaks: budget ? Number(budget) : null,
      durasiMaks: durasi ? Number(durasi) : null,
      format: $("#format").value,
    });

    const catatan = [];
    if (tersaring.budget) catatan.push(`${tersaring.budget} program disembunyikan karena di atas budget`);
    if (tersaring.durasi) catatan.push(`${tersaring.durasi} program disembunyikan karena terlalu lama`);

    let html = `<div class="ringkas">${hasil.length} program untuk <b>${JENJANG[state.jenjang].label}</b>` +
      (catatan.length ? ` · <span class="warn">${catatan.join(" · ")}</span>` : "") + `</div>`;

    if (!hasil.length) {
      html += `<p class="kosong">Tidak ada program yang cocok. Coba longgarkan budget atau durasi.</p>`;
    }

    html += hasil.map((p, i) => `
      <article class="kartu ${i === 0 && hasil.length > 1 ? "top" : ""}">
        ${i === 0 && hasil.length > 1 ? `<span class="badge">Paling cocok</span>` : ""}
        <h3>${p.nama}</h3>
        <p class="meta">${p.minat.map((m) => `<span class="tag ${p.minatCocok.includes(m) ? "cocok" : ""}">${MINAT[m]}</span>`).join("")}</p>
        <p>${p.deskripsi}</p>
        <p class="hasil-akhir">🎯 ${p.hasil}</p>
        <dl>
          <div><dt>Harga</dt><dd>${rupiah(p.harga)}</dd></div>
          <div><dt>Durasi</dt><dd>${p.durasiHari} hari</dd></div>
          <div><dt>Format</dt><dd>${p.format}</dd></div>
          <div><dt>Kuota</dt><dd>${p.kuota} anak</dd></div>
        </dl>
        <p class="alasan">Kenapa direkomendasikan: ${p.alasan.join(" · ")} <span class="skor">(skor ${p.skor})</span></p>
        <button type="button" class="daftar" data-nama="${p.nama}">Daftar (dummy)</button>
      </article>`).join("");
    out.innerHTML = html;
  }

  $("#hasil").addEventListener("click", (e) => {
    const b = e.target.closest(".daftar"); if (!b) return;
    alert(`Ini versi dummy — pendaftaran "${b.dataset.nama}" belum tersambung ke sistem apa pun.`);
  });

  render();
})();
