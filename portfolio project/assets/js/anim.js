/* =====================================================================
   ANIM.JS — animasi ala Persona 5 pakai Web Animations API (bawaan browser,
   tanpa library). Isi data-reveal di HTML menentukan gaya masuknya:
     data-reveal          -> slam: masuk dari kiri sambil miring
     data-reveal="pop"    -> pop: membesar dari kanan sambil berputar
     data-reveal="letters"-> huruf ransom jatuh satu per satu
     data-reveal="stamp"  -> cap: dihantam dari besar ke kecil
   ===================================================================== */
window.Anim = (function () {
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SLAM = "cubic-bezier(.2,.9,.25,1.15)";
  var CUT = "cubic-bezier(.75,0,.2,1)";
  var wipeEl = document.getElementById("wipe");
  var panes = wipeEl.querySelectorAll(".pane");

  /* ---------- gaya masuk per elemen ---------- */
  function reveal(el, delay) {
    el.style.opacity = "1";
    var type = el.dataset.reveal || "slam";
    var o = { duration: 560, delay: delay, easing: SLAM, fill: "backwards" };

    if (type === "letters") {
      el.querySelectorAll(".ch").forEach(function (ch, i) {
        var r = (Ransom.hash(ch.textContent + i) % 50) - 25; // tiap huruf berputar beda
        ch.animate(
          [{ opacity: 0, scale: 2.8, rotate: r + "deg" }, { opacity: 1, scale: 1, rotate: "0deg" }],
          { duration: 420, delay: delay + i * 55, easing: SLAM, fill: "backwards" }
        );
      });
    } else if (type === "pop") {
      el.animate([
        { opacity: 0, scale: 0.55, rotate: "-12deg", translate: "80px 0" },
        { opacity: 1, scale: 1, rotate: "0deg", translate: "0 0" }
      ], Object.assign(o, { duration: 640 }));
    } else if (type === "stamp") {
      el.animate([{ opacity: 0, scale: 3 }, { opacity: 1, scale: 1 }], Object.assign(o, { duration: 380, delay: delay + 450 }));
    } else {
      el.animate([
        { opacity: 0, translate: "-110px 0", rotate: "-7deg" },
        { opacity: 1, translate: "0 0", rotate: "0deg" }
      ], o);
    }

    // papan skill melesat bergantian kiri/kanan, lalu bar terisi + angka menghitung naik
    el.querySelectorAll(".skill-row").forEach(function (row, i) {
      var d = delay + 250 + i * 110;
      row.animate([
        { opacity: 0, translate: (i % 2 ? "160px" : "-160px") + " 0", scale: 1.15 },
        { opacity: 1, translate: "0 0", scale: 1 }
      ], { duration: 480, delay: d - 150, easing: SLAM, fill: "backwards" });
      row.querySelector(".skill-fill").animate([{ scale: "0 1" }, { scale: "1 1" }], { duration: 950, delay: d, easing: CUT, fill: "backwards" });
      countUp(row.querySelector("[data-count]"), d);
    });
  }

  function countUp(el, delay) {
    var target = +el.dataset.count, t0 = performance.now() + delay;
    el.textContent = "0";
    (function step(now) {
      var p = Math.min(Math.max((now - t0) / 900, 0), 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0 - delay);
  }

  /* ---------- sapuan merah-hitam-putih, mid() dipanggil saat layar tertutup ---------- */
  function wipe(mid) {
    var frames = ["-150%", "0", "0", "150%"].map(function (x, i) {
      return { transform: "translateX(" + x + ") skewX(-18deg)", offset: [0, .42, .56, 1][i], easing: CUT };
    });
    wipeEl.classList.add("go");
    var last;
    panes.forEach(function (p, i) { last = p.animate(frames, { duration: 760, delay: i * 60 }); });
    setTimeout(mid, 120 + 760 * 0.49);
    last.onfinish = function () { wipeEl.classList.remove("go"); };
  }

  /* ---------- kotak dialog: teks diketik huruf demi huruf ---------- */
  var typer;
  function dialog(textEl, text, subEl, sub) {
    clearInterval(typer);
    subEl.textContent = sub;
    if (reduced) { textEl.textContent = text; return; }
    subEl.style.opacity = "0";
    textEl.closest(".dialog-box").animate([{ rotate: "-1.5deg", scale: 1.03 }, { rotate: "0deg", scale: 1 }], { duration: 300, easing: SLAM });
    var i = 0;
    textEl.textContent = "";
    typer = setInterval(function () {
      textEl.textContent = text.slice(0, ++i);
      if (i < text.length) return;
      clearInterval(typer);
      subEl.style.opacity = "1";
      subEl.animate([{ opacity: 0, translate: "-30px 0" }, { opacity: 1, translate: "0 0" }], { duration: 320, easing: SLAM });
    }, 38);
  }

  var all = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  /* ---------- Kurangi gerakan: tampilkan semua, tanpa animasi ---------- */
  if (reduced || !("IntersectionObserver" in window) || !document.body.animate) {
    all.forEach(function (el) { el.style.opacity = "1"; });
    return { dialog: dialog, wipe: function (mid) { mid(); } };
  }

  /* ---------- Saat halaman dibuka: sapuan, lalu hero masuk berurutan ---------- */
  var hero = all.filter(function (el) { return el.closest("#top"); });
  wipe(function () { hero.forEach(function (el, i) { reveal(el, 120 + i * 110); }); });

  /* ---------- Sisanya masuk saat di-scroll ---------- */
  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      reveal(e.target, n++ * 90); // yang masuk bersamaan dibuat bergantian
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -40px 0px" });
  all.filter(function (el) { return hero.indexOf(el) < 0; }).forEach(function (el) { io.observe(el); });

  /* ---------- Latar sinar hanya berputar saat kelihatan (hemat baterai) ---------- */
  var bgIo = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle("spin", e.isIntersecting); });
  });
  document.querySelectorAll(".rays").forEach(function (el) { bgIo.observe(el); });

  /* ---------- Klik link menu: sapuan dulu, lompat di balik sapuan ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    var target = a && document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    wipe(function () {
      target.scrollIntoView({ behavior: "instant", block: "start" });
      history.replaceState(null, "", a.getAttribute("href"));
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  return { dialog: dialog, wipe: wipe };
})();
