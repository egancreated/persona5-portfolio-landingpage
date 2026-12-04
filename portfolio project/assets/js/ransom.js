/* =====================================================================
   RANSOM.JS — huruf "surat kaleng" khas Persona 5.
   Polanya meniru teks P5: tiap huruf di kotak hitam miring, sesekali
   huruf merah / kotak putih, huruf pertama besar di atas kotak hitam+merah
   bertumpuk, dan satu kata utuh diberi garis tepi putih seperti stiker.
   Font dicampur seperti potongan koran: Jost (mirip Futura, font logo P5),
   Anton, Archivo Black, Abril Fatface (serif), Oswald, Bebas Neue.
   Acaknya pakai hash, jadi tampilannya selalu sama setiap kali dibuka.
   Pakai: <span class="ransom" data-ransom="TEKS"></span>
   ===================================================================== */

window.Ransom = (function () {
  var FONTS = ["f-jost", "f-anton", "f-archivo", "f-abril", "f-jost", "f-oswald", "f-bebas"];

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 13;
    return h >>> 0;
  }

  function render(el, text) {
    text = text != null ? text : (el.dataset.ransom || el.textContent || "");
    el.dataset.ransom = text;
    el.setAttribute("aria-label", text);
    el.setAttribute("role", "img");
    el.textContent = "";

    var words = text.split(" ");
    words.forEach(function (word, w) {
      var wordEl = document.createElement("span");
      wordEl.className = "rw";
      wordEl.setAttribute("aria-hidden", "true");

      Array.prototype.forEach.call(word, function (c, i) {
        var h = hash(text + "|" + w + "|" + i + c);
        var span = document.createElement("span");
        var isFirst = i === 0;

        // kebanyakan kotak hitam huruf putih; sesekali huruf merah, kotak putih, atau tanpa kotak
        var v = h % 10;
        var tone = v < 5 ? "t-k" : v < 7 ? "t-w" : v < 8 ? "t-kr" : "t-o";
        if (isFirst && w === 0) tone = "t-first"; // huruf pertama: kotak hitam + merah bertumpuk

        span.className = "ch " + FONTS[(h >> 4) % FONTS.length] + " " + tone;
        span.textContent = c;

        var rot = ((h >> 8) % 19) - 9;               // -9..9 derajat
        var scale = 0.82 + ((h >> 12) % 26) / 100;   // 0.82..1.07
        if (isFirst) scale += 0.18;                  // huruf awal tiap kata lebih besar
        var dy = ((h >> 16) % 9) - 4;                // -4..4 px
        span.style.setProperty("--t", "rotate(" + rot + "deg) scale(" + scale.toFixed(2) + ") translateY(" + dy + "px)");
        span.style.setProperty("--i", i + w * 3);
        wordEl.appendChild(span);
      });
      el.appendChild(wordEl);
    });
  }

  function renderAll(root) {
    (root || document).querySelectorAll(".ransom").forEach(function (el) { render(el); });
  }

  return { hash: hash, render: render, renderAll: renderAll };
})();
