/* =====================================================================
   LANDING.JS — mengisi halaman dari data.js
   Isi website diedit di data.js. Animasi ada di anim.js.
   ===================================================================== */
(function () {
  var D = window.PORTO;
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel) { return document.querySelectorAll(sel); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------- Kalender khas P5 di pojok kiri atas ---------- */
  var now = new Date();
  $("cal-date").textContent = (now.getMonth() + 1) + "/" + now.getDate();
  $("cal-day").textContent = ["MIN", "SEN", "SEL", "RAB", "KAM", "JUM", "SAB"][now.getDay()];

  /* ---------- Hero ---------- */
  $("hero-name").querySelector(".ransom").dataset.ransom = D.nama;
  $("hero-role").textContent = D.jabatan;
  $("hero-tagline").textContent = D.tagline;
  all(".js-codename").forEach(function (el) { el.textContent = D.codename; });
  all(".js-photo").forEach(function (img) {
    img.src = D.foto; img.alt = "Foto " + D.nama;
    img.style.objectPosition = D.fotoPosisi || "";
  });
  document.title = D.nama + " · Portofolio";

  /* ---------- Skill (rank ala Social Stats) ---------- */
  function rankOf(n) {
    if (n >= 90) return ["MAX", "Legendaris"];
    if (n >= 70) return ["4", "Mahir"];
    if (n >= 50) return ["3", "Terlatih"];
    if (n >= 30) return ["2", "Berkembang"];
    return ["1", "Pemula"];
  }
  // tiap skill = papan panah ala stiker "You'll never see it coming"
  $("skill-list").innerHTML = D.skill.map(function (g) {
    return '<div class="skill-group" data-reveal><h3 class="skill-group-title">' + esc(g.grup) + "</h3>" +
      g.item.map(function (s) {
        var r = rankOf(s.nilai);
        return '<div class="skill-row' + (r[0] === "MAX" ? " is-max" : "") + '" style="--v:' + s.nilai + "%;--tilt:" + ((Ransom.hash(s.nama) % 5) - 2) * 0.7 + 'deg"><div class="skill-slab">' +
          '<span class="skill-name"><span class="ransom" data-ransom="' + esc(s.nama.toUpperCase()) + '"></span></span>' +
          '<span class="skill-track" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + s.nilai + '" aria-label="' + esc(s.nama) + '">' +
            '<span class="skill-bed"><span class="skill-fill"></span></span></span>' +
          '<span class="skill-num"><b data-count="' + s.nilai + '">' + s.nilai + "</b><small>%</small></span>" +
          '<span class="skill-rank">Rank ' + r[0] + " <i>" + r[1] + "</i></span>" +
        "</div></div>";
      }).join("") + "</div>";
  }).join("");

  /* ---------- Galeri ---------- */
  $("galeri-list").innerHTML = D.galeri.map(function (g) {
    var tilt = ((Ransom.hash(g.src) % 7) - 3) * 0.8;
    return '<li class="shot" data-reveal="pop" style="--tilt:' + tilt + 'deg">' +
      '<figure><div class="shot-frame"><img src="' + esc(g.src) + '" alt="' + esc(g.ket) + '" style="object-position:' + esc(g.posisi || "50% 20%") + '" width="800" height="1000" loading="lazy"></div>' +
      "<figcaption>" + esc(g.ket) + "</figcaption></figure></li>";
  }).join("");

  var qi = 0;
  function showQuote() {
    var q = D.quotes[qi % D.quotes.length];
    $("quote-by").textContent = q.oleh;
    $("quote-live").textContent = q.teks + " " + q.arti;
    if (window.Anim) Anim.dialog($("quote-text"), q.teks, $("quote-arti"), q.arti);
    else { $("quote-text").textContent = q.teks; $("quote-arti").textContent = q.arti; }
  }
  $("quote-next").addEventListener("click", function () { qi++; showQuote(); });

  /* ---------- Profil ---------- */
  $("id-name").textContent = D.nama;
  $("id-status").textContent = D.status;
  $("id-role").textContent = D.jabatan;
  $("stamp").textContent = D.status.toUpperCase();
  if (D.kelas) $("id-kelas").textContent = D.kelas; else $("row-kelas").remove();
  if (D.sekolah) $("id-sekolah").textContent = D.sekolah; else $("row-sekolah").remove();

  var ROMAWI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  $("hobi-list").innerHTML = D.hobi.map(function (h, i) {
    var stars = "";
    for (var s = 1; s <= 5; s++) stars += '<span class="' + (s <= h.rank ? "on" : "") + '">★</span>';
    return '<li class="hobi-card" data-reveal style="--tilt:' + ((Ransom.hash(h.nama) % 5) - 2) * 0.8 + 'deg">' +
      '<span class="hobi-num" aria-hidden="true">' + ROMAWI[i % ROMAWI.length] + "</span><div>" +
      '<p class="hobi-name">' + esc(h.nama) + "</p>" +
      '<p class="hobi-ket">' + esc(h.ket) + "</p>" +
      '<p class="hobi-rank" role="img" aria-label="Rank ' + h.rank + ' dari 5">' + stars + "</p></div></li>";
  }).join("");

  /* ---------- Kontak: Instagram, WhatsApp, GitHub ---------- */
  // wa.me butuh angka saja dengan kode negara: "0812-3456 7890" -> "6281234567890"
  function waNumber(s) {
    var n = String(s).replace(/\D/g, "");
    return n.charAt(0) === "0" ? "62" + n.slice(1) : n;
  }
  console.assert(waNumber("0812-3456 7890") === "6281234567890" && waNumber("+62 812 345") === "62812345", "waNumber");

  var K = D.kontak || {};
  var links = [];
  if (K.instagram) links.push(["Instagram", "https://instagram.com/" + encodeURIComponent(K.instagram.replace(/^@/, "")), "@" + K.instagram.replace(/^@/, "")]);
  if (K.whatsapp) links.push(["WhatsApp", "https://wa.me/" + waNumber(K.whatsapp), "+" + waNumber(K.whatsapp)]);
  if (K.github) links.push(["GitHub", "https://github.com/" + encodeURIComponent(K.github), K.github]);
  $("kontak-links").innerHTML = links.map(function (l) {
    return '<li data-reveal><a class="sns" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' +
      '<span class="sns-shard" aria-hidden="true"></span>' +
      '<span class="sns-name">' + l[0] + '</span><span class="sns-id">' + esc(l[2]) + "</span>" +
      '<span class="sns-go" aria-hidden="true">▶</span></a></li>';
  }).join("");

  /* ---------- Huruf ransom (setelah semua teks terisi) ---------- */
  Ransom.renderAll();

  /* ---------- Menu HP ---------- */
  var btn = $("menu-btn"), nav = $("nav");
  btn.addEventListener("click", function () {
    btn.setAttribute("aria-expanded", nav.classList.toggle("is-open"));
  });
  $("nav-links").addEventListener("click", function (e) {
    if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
  });
})();
