/* =====================================================================
   DATA.JS — SEMUA ISI WEBSITE ADA DI SINI
   Ganti teks di bawah, simpan, lalu refresh browser. Tidak perlu
   menyentuh file HTML atau JS lain.
   ===================================================================== */

window.PORTO = {

  /* ---------- HALAMAN AWAL ---------- */
  nama: "ALFIE FAUZAN A.",              // <- ganti dengan namamu (huruf besar paling keren)
  codename: "The thieves in AI" ,            // nama samaran ala Phantom Thieves, bebas
  jabatan: "full stack web developer & art anthusiast",
  tagline: "pelajar, programmer, dan seniman tapi rada bolot",

  // Foto kamu: taruh file di assets/img/me/ dengan nama foto-saya.jpg
  // (atau ganti path di bawah ini kalau namanya beda)
  foto: "assets/img/me/foto-saya.jpg",
  // Titik fokus foto: "kiri-kanan atas-bawah" dalam persen.
  // Kepala terpotong? Kecilkan angka kedua (misal "50% 10%"). Badan terpotong? Besarkan.
  fotoPosisi: "45% 30%",

  /* ---------- HALAMAN SKILL ----------
     Tiap skill tampil sebagai kartu logo (digambar oleh skill.js).
     logo = salah satu: "html", "css", "js", "tailwind", "python", "robot".
     Logo lain belum ada? Isi bebas, kartu akan menampilkan inisial namanya.  */
  skill: [
    {
      grup: "Website Fullstack",
      item: [
        { nama: "HTML",         logo: "html" },
        { nama: "CSS",          logo: "css" },
        { nama: "JavaScript",   logo: "js" },
        { nama: "Tailwind CSS", logo: "tailwind" }
      ]
    },
    {
      grup: "Python",
      item: [ { nama: "Python", logo: "python" } ]
    },
    {
      grup: "Robotik",
      item: [ { nama: "Robotik", logo: "robot" } ]
    }
  ],

  /* ---------- HALAMAN GALERI ----------
     Foto real life (bingkai tegak 4:5). Taruh file di assets/img/galeri/
     Jumlahnya bebas, tinggal tambah/hapus baris.
     posisi = titik fokus foto, cara pakainya sama seperti fotoPosisi di atas. */
  galeri: [
    { src: "assets/img/galeri/foto-1.jpg", ket: "vokalis", posisi: "50% 20%" },
    { src: "assets/img/galeri/foto-2.jpg", ket: "content creator",   posisi: "50% 50%" },
    { src: "assets/img/galeri/foto-3.jpg", ket: "guitarist",  posisi: "50% 0%" },
    { src: "assets/img/galeri/foto-4.jpg", ket: "pencinta alam", posisi: "50% 30%" }
  ],

  // Kutipan dari Persona 5 / Royal. Berganti mengikuti slide foto.
  quotes: [
    { teks: "It's Showtime!",          arti: "Saatnya pertunjukan dimulai.",        oleh: "Joker" },
    { teks: "Ravage them!",            arti: "Hajar mereka!",                       oleh: "Joker" },
    { teks: "Checkmate.",              arti: "Skakmat.",                            oleh: "Joker" },
    { teks: "I am thou, thou art I...", arti: "Aku adalah kamu, kamu adalah aku...", oleh: "Arsène" },
    { teks: "The show's over.",        arti: "Pertunjukannya sudah selesai.",       oleh: "Joker" }
  ],

  /* ---------- HALAMAN PROFIL ---------- */
  status: "Pelajar",
  kelas: "X RPL",                 // kosongkan ("") kalau tidak mau ditampilkan
  sekolah: "",                    // isi nama sekolah kalau mau

  // Hobi. rank = 1 sampai 5 (seperti rank Confidant di game)
  hobi: [
    { nama: "Musisi",   ket: "gitar,vokal semua bisa asalkan ada lagunya.",            rank: 4 },
    { nama: "Bikin Web", ket: "Baru buat portfolio doang, tapi udah lumayan bisa.",       rank: 4 },
    { nama: "Puisi",    ket: "Nulis puisi, cuman gabut sih yang penting ada jiwa seni.",        rank: 3 }
  ],

  /* ---------- KONTAK (bagian paling bawah) ----------
     Kosongkan ("") yang tidak mau ditampilkan.                           */
  kontak: {
    instagram: "celjnxmntg",    // tanpa @
    whatsapp: "081322944044",     // boleh 08... atau 628..., spasi/strip tidak masalah
    github: "egancreated"
  },

  /* ---------- MUSIK (pemutar di pojok kiri bawah) ----------
     Taruh file .mp3 di assets/audio/, lalu tambah satu baris di sini.
     Urutan di sini = urutan daftar lagu.                                */
  musik: [
    { judul: "Beneath the Mask", artis: "Lyn", src: "assets/audio/beneath-the-mask.mp3" },
    { judul: "Last Surprise",    artis: "Lyn", src: "assets/audio/last-surprise.mp3" },
    { judul: "Life Will Change", artis: "Lyn", src: "assets/audio/life-will-change.mp3" }
  ]
};
