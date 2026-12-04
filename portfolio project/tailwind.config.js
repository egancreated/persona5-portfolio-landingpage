/* Konfigurasi Tailwind. Warna & font tema Persona 5 ada di sini.
   Dipakai oleh: npm run build  (lihat README.md) */
if (typeof module !== "undefined") {
  module.exports = config();
} else {
  // mode CDN (tanpa build): dibaca oleh https://cdn.tailwindcss.com
  window.tailwind = window.tailwind || {};
  tailwind.config = config();
}

function config() {
  return {
    content: ["./index.html", "./assets/js/**/*.js"],
    theme: {
      extend: {
        colors: {
          p5: {
            red: "#E60012",
            blood: "#8C0010",
            black: "#000000",
            ink: "#111111",
            white: "#FFFFFF",
            paper: "#F2EFE8"
          }
        },
        fontFamily: {
          display: ["Anton", "Impact", "sans-serif"],
          block: ["'Archivo Black'", "Arial Black", "sans-serif"],
          cond: ["'Bebas Neue'", "Impact", "sans-serif"],
          oswald: ["Oswald", "'Arial Narrow'", "sans-serif"],
          jost: ["Jost", "Futura", "sans-serif"],
          abril: ["'Abril Fatface'", "Georgia", "serif"],
          body: ["'Barlow Condensed'", "'Arial Narrow'", "sans-serif"]
        }
      }
    }
  };
}
