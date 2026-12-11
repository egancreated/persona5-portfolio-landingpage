/* =====================================================================
   SKILL.JS — halaman Skill: logo tiap skill ala kartu Persona 5
   Daftar skill diedit di data.js (nama + logo). Logo yang tersedia ada
   di LOGO di bawah; kalau kunci logo tidak ada, kartu memakai inisial.
   Logo: Material Icon Theme (MIT) & Tailwind, digambar ulang satu warna.
   ===================================================================== */
(function () {
  var LOGO = {
    html: '<svg viewBox="0 0 32 32"><path d="m4 4 2 22 10 2 10-2 2-22Zm19.72 7H11.28l.29 3h11.86l-.802 9.335L15.99 25l-6.635-1.646L8.93 19h3.02l.19 2 3.86.77 3.84-.77.29-4H8.84L8 8h16Z"/></svg>',
    css: '<svg viewBox="0 0 24 24"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/></svg>',
    js: '<svg viewBox="0 0 16 16"><path d="M2 2v12h12V2zm6 6h1v4a1.003 1.003 0 0 1-1 1H7a1.003 1.003 0 0 1-1-1v-1h1v1h1zm3 0h2v1h-2v1h1a1.003 1.003 0 0 1 1 1v1a1.003 1.003 0 0 1-1 1h-2v-1h2v-1h-1a1.003 1.003 0 0 1-1-1V9a1.003 1.003 0 0 1 1-1"/></svg>',
    tailwind: '<svg viewBox="0 0 24 24"><path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.665 17.818 9.026 19.2 12 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6 12z"/></svg>',
    python: '<svg viewBox="0 0 24 24"><path d="M9.86 2A2.86 2.86 0 0 0 7 4.86v1.68h4.29c.39 0 .71.57.71.96H4.86A2.86 2.86 0 0 0 2 10.36v3.781a2.86 2.86 0 0 0 2.86 2.86h1.18v-2.68a2.85 2.85 0 0 1 2.85-2.86h5.25c1.58 0 2.86-1.271 2.86-2.851V4.86A2.86 2.86 0 0 0 14.14 2zm-.72 1.61c.4 0 .72.12.72.71s-.32.891-.72.891c-.39 0-.71-.3-.71-.89s.32-.711.71-.711"/><path d="M17.959 7v2.68a2.85 2.85 0 0 1-2.85 2.859H9.86A2.85 2.85 0 0 0 7 15.389v3.75a2.86 2.86 0 0 0 2.86 2.86h4.28A2.86 2.86 0 0 0 17 19.14v-1.68h-4.291c-.39 0-.709-.57-.709-.96h7.14A2.86 2.86 0 0 0 22 13.64V9.86A2.86 2.86 0 0 0 19.14 7zm-3.099 11.789c.39 0 .71.3.71.89a.71.71 0 0 1-.71.71c-.4 0-.72-.12-.72-.71s.32-.89.72-.89"/></svg>',
    robot: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1a1.5 1.5 0 0 1 .75 2.8V6.5H18a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3h5.25V3.8A1.5 1.5 0 0 1 12 1zM8.5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM8 16v1.5h8V16zM1 10.5h1.5v5H1zm20.5 0H23v5h-1.5z"/></svg>'
  };

  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  // tiap skill = kartu hitam bergerigi, logo di dalam pecahan putih
  document.getElementById("skill-list").innerHTML = window.PORTO.skill.map(function (g) {
    return '<div class="skill-group" data-reveal><h3 class="skill-group-title">' + esc(g.grup) + "</h3>" +
      '<ul class="skill-cards">' + g.item.map(function (s) {
        var logo = LOGO[s.logo] || '<b class="skill-initial">' + esc(s.nama.slice(0, 2)) + "</b>";
        return '<li class="skill-card" style="--tilt:' + ((Ransom.hash(s.nama) % 5) - 2) * 1.2 + 'deg">' +
          '<span class="skill-logo" aria-hidden="true">' + logo + "</span>" +
          '<span class="skill-name"><span class="ransom" data-ransom="' + esc(s.nama.toUpperCase()) + '"></span></span></li>';
      }).join("") + "</ul></div>";
  }).join("");
})();
