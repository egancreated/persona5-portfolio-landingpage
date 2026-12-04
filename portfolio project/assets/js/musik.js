/* =====================================================================
   MUSIK.JS — pemutar BGM ala Persona 5 di pojok kiri bawah.
   Daftar lagu diambil dari data.js (bagian musik).
   Volume, status bisu, dan lagu terakhir diingat di browser ini.
   Lagu tidak diputar otomatis: browser memblokir audio sebelum pengunjung
   menekan sesuatu, jadi pengunjung menekan tombol putar sendiri.
   ===================================================================== */
(function () {
  var list = (window.PORTO && window.PORTO.musik) || [];
  var root = document.getElementById("bgm");
  if (!root) return;
  if (!list.length) { root.remove(); return; }

  var $ = function (s) { return root.querySelector(s); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var fmt = function (t) {
    t = Math.floor(isFinite(t) ? t : 0);
    return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var audio = new Audio();
  audio.preload = "metadata";
  var seek = $(".bgm-seek"), vol = $(".bgm-volume"), playBtn = $(".bgm-play"), muteBtn = $(".bgm-mute");
  var toggle = $(".bgm-toggle"), dragging = false;

  /* ---------- pengaturan tersimpan (bisa gagal di mode privat, jadi dibungkus try) ---------- */
  var KEY = "p5-bgm";
  var st = { i: 0, vol: 0.5, muted: false };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved) { st.i = saved.i; st.vol = saved.vol; st.muted = saved.muted; } } catch (e) {}
  if (!(st.i >= 0 && st.i < list.length)) st.i = 0;
  if (!(st.vol >= 0 && st.vol <= 1)) st.vol = 0.5;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ i: st.i, vol: audio.volume, muted: audio.muted })); } catch (e) {}
  }

  /* ---------- isi bar (bagian merah) mengikuti nilai slider ---------- */
  function paint(input) { input.style.setProperty("--p", (input.value / input.max * 100) + "%"); }

  /* ---------- daftar lagu ---------- */
  $(".bgm-list").innerHTML = list.map(function (m, i) {
    return '<li><button type="button" class="bgm-item" data-i="' + i + '">' +
      '<span class="bgm-no" aria-hidden="true">' + (i + 1) + "</span>" +
      '<span class="bgm-it"><b>' + esc(m.judul) + "</b><small>" + esc(m.artis || "") + "</small></span>" +
      '<span class="bgm-eq" aria-hidden="true"><i></i><i></i><i></i></span></button></li>';
  }).join("");
  $(".bgm-list").addEventListener("click", function (e) {
    var b = e.target.closest(".bgm-item");
    if (b) load(+b.dataset.i, true);
  });

  /* ---------- ganti lagu ---------- */
  function load(i, play) {
    st.i = (i + list.length) % list.length;
    var m = list[st.i];
    audio.src = m.src;
    $(".bgm-title").textContent = m.judul;
    $(".bgm-artist").textContent = m.artis || "";
    root.querySelectorAll(".bgm-item").forEach(function (b, k) {
      if (k === st.i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    seek.value = 0; paint(seek);
    $(".bgm-time").textContent = "0:00 / 0:00";
    if (!reduced && $(".bgm-title").animate) {
      $(".bgm-title").animate(
        [{ opacity: 0, translate: "-40px 0", rotate: "-4deg" }, { opacity: 1, translate: "0 0", rotate: "0deg" }],
        { duration: 380, easing: "cubic-bezier(.2,.9,.25,1.15)" }
      );
    }
    save();
    if (play) audio.play().catch(function () {});
  }

  function setPlaying(on) {
    root.classList.toggle("is-playing", on);
    playBtn.setAttribute("aria-label", on ? "Jeda" : "Putar");
  }

  playBtn.addEventListener("click", function () {
    if (audio.paused) audio.play().catch(function () {}); else audio.pause();
  });
  $(".bgm-prev").addEventListener("click", function () {
    // seperti pemutar musik biasa: kalau lagu sudah jalan > 3 detik, ulang dari awal dulu
    if (audio.currentTime > 3) audio.currentTime = 0; else load(st.i - 1, !audio.paused);
  });
  $(".bgm-next").addEventListener("click", function () { load(st.i + 1, !audio.paused); });

  audio.addEventListener("play", function () { setPlaying(true); });
  audio.addEventListener("pause", function () { setPlaying(false); });
  audio.addEventListener("ended", function () { load(st.i + 1, true); }); // lanjut ke lagu berikutnya, berputar terus
  audio.addEventListener("error", function () {
    setPlaying(false);
    $(".bgm-artist").textContent = "File lagu tidak ditemukan: " + list[st.i].src;
  });

  /* ---------- posisi lagu ---------- */
  audio.addEventListener("loadedmetadata", function () { $(".bgm-time").textContent = "0:00 / " + fmt(audio.duration); });
  audio.addEventListener("timeupdate", function () {
    if (dragging || !audio.duration) return;
    seek.value = Math.round(audio.currentTime / audio.duration * 1000); paint(seek);
    $(".bgm-time").textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration);
  });
  seek.addEventListener("input", function () {
    dragging = true; paint(seek);
    if (audio.duration) $(".bgm-time").textContent = fmt(seek.value / 1000 * audio.duration) + " / " + fmt(audio.duration);
  });
  seek.addEventListener("change", function () {
    if (audio.duration) audio.currentTime = seek.value / 1000 * audio.duration;
    dragging = false;
  });

  /* ---------- volume & bisu ---------- */
  function showVolume() {
    var off = audio.muted || audio.volume === 0;
    root.classList.toggle("is-muted", off);
    muteBtn.setAttribute("aria-pressed", off);
    muteBtn.setAttribute("aria-label", off ? "Nyalakan suara" : "Bisukan");
    vol.value = audio.muted ? 0 : Math.round(audio.volume * 100); paint(vol);
  }
  vol.addEventListener("input", function () {
    audio.volume = vol.value / 100;
    audio.muted = audio.volume === 0;
    showVolume(); save();
  });
  muteBtn.addEventListener("click", function () {
    if (audio.muted || audio.volume === 0) {
      audio.muted = false;
      if (audio.volume === 0) audio.volume = 0.5; // dari volume 0, nyalakan lagi ke setengah
    } else {
      audio.muted = true;
    }
    showVolume(); save();
  });

  /* ---------- buka / kecilkan panel ---------- */
  function setOpen(open) {
    root.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Kecilkan pemutar musik" : "Buka pemutar musik");
  }
  toggle.addEventListener("click", function () { setOpen(!root.classList.contains("is-open")); });
  $(".bgm-min").addEventListener("click", function () { setOpen(false); toggle.focus(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
  });
  // klik di luar pemutar = tutup panel, supaya tidak menutupi isi halaman
  document.addEventListener("click", function (e) {
    if (root.classList.contains("is-open") && !root.contains(e.target)) setOpen(false);
  });
  // awalnya hanya tombol piringan, panel dibuka saat diklik
  setOpen(false);

  /* ---------- mulai ---------- */
  audio.volume = st.vol;
  audio.muted = st.muted;
showVolume();
  load(st.i, false);

  /* ---------- AUTOPLAY ----------
     Coba putar langsung. Kalau diblokir browser (biasanya begitu), musik
     mulai saat pengunjung pertama kali klik, menekan tombol, atau menyentuh layar. */
  var EVENTS = ["click", "keydown", "touchstart"];
  function mulai(e) {
    EVENTS.forEach(function (ev) { document.removeEventListener(ev, mulai, true); });
    if (e && root.contains(e.target)) return; // klik di pemutar sudah ditangani tombolnya sendiri
    audio.play().catch(function () {});
  }
  audio.play().catch(function () {
    EVENTS.forEach(function (ev) { document.addEventListener(ev, mulai, true); });
  });
})();