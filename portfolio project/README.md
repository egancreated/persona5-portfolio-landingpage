# Landing Page Portofolio Persona 5 Royal

Satu halaman portofolio bertema menu Persona 5 Royal. Dibuat pakai Tailwind CSS dan JavaScript biasa (tanpa framework, tanpa library animasi).

## Cara buka

Klik dua kali `index.html`. Bisa jalan tanpa internet karena font dan gambar sudah disimpan di folder `assets`.

## Struktur folder

```
landing-p5/
├── index.html              kerangka halaman (layout pakai class Tailwind)
├── tailwind.config.js      warna & font tema P5 untuk Tailwind
├── package.json            perintah build Tailwind
└── assets/
    ├── css/
    │   ├── tailwind-input.css   sumber Tailwind
    │   ├── tailwind.css         hasil build Tailwind (jangan diedit manual)
    │   └── p5.css               gaya khusus P5: bingkai bergerigi, huruf ransom, latar sinar
    ├── js/
    │   ├── data.js        ISI WEBSITE: nama, skill, foto, hobi, kontak, musik  <- edit di sini
    │   ├── ransom.js      efek huruf "surat kaleng"
    │   ├── skill.js       kartu logo skill (daftar logo ada di sini)
    │   ├── landing.js     mengisi halaman dari data.js
    │   ├── anim.js        animasi: sapuan layar, huruf jatuh, kartu skill, kotak dialog
    │   └── musik.js       pemutar musik (BGM) di pojok kiri bawah
    ├── audio/             lagu .mp3 untuk pemutar musik
    ├── fonts/             Jost, Anton, Archivo Black, Abril Fatface, Bebas Neue, Oswald, Barlow Condensed
    └── img/
        ├── me/foto-saya.jpg         <- ganti dengan fotomu (rasio 4:5), muncul di hero, skill, dan kartu profil
        ├── galeri/foto-1..4.jpg     <- ganti dengan foto real life (rasio 4:5, tegak)
        ├── kota/kota.jpg            latar gedung di bagian Skill
        └── joker/, makoto/          ilustrasi karakter
```

## Yang perlu kamu ganti

1. Buka `assets/js/data.js`, isi `nama`, `codename`, `kelas`, `sekolah`, `hobi`.
2. Di bagian `kontak`, isi `instagram` (tanpa @), `whatsapp`, dan `github`. Nomor WA boleh ditulis `0812...`, nanti otomatis diubah ke `62812...`. Kosongkan (`""`) yang tidak mau ditampilkan.
3. Taruh fotomu di `assets/img/me/foto-saya.jpg` dan foto real life di `assets/img/galeri/`.

## Musik

Pemutar musik ada di pojok kiri bawah (tombol piringan "BGM"). Klik untuk membuka panel: putar/jeda, lagu sebelumnya/berikutnya, geser posisi lagu, volume, bisu, dan daftar lagu. Setelah satu lagu habis, otomatis lanjut ke lagu berikutnya. Volume dan lagu terakhir diingat browser.

Menambah lagu: taruh file `.mp3` di `assets/audio/`, lalu tambah satu baris di bagian `musik` pada `data.js`:

```
{ judul: "Rivers in the Desert", artis: "Lyn", src: "assets/audio/rivers-in-the-desert.mp3" },
```

Lagu tidak diputar otomatis saat halaman dibuka, karena browser memblokir audio sebelum pengunjung menekan sesuatu.

## Animasi

Gaya masuk tiap elemen diatur dari atribut `data-reveal` di `index.html`:

| Nilai | Gerakan |
|---|---|
| `data-reveal` | masuk dari kiri sambil miring |
| `data-reveal="pop"` | membesar sambil berputar |
| `data-reveal="letters"` | huruf ransom jatuh satu per satu |
| `data-reveal="stamp"` | dihantam seperti cap |

Klik menu memunculkan sapuan merah-hitam-putih sebelum pindah bagian. Kalau di pengaturan HP/laptop "kurangi gerakan" (reduce motion) aktif, semua animasi dimatikan.

## Edit class Tailwind

Kalau kamu menambah atau mengganti class Tailwind di `index.html` atau file JS, build ulang CSS-nya:

```
npm install
npm run dev      (otomatis build ulang tiap kali file disimpan)
npm run build    (build sekali, versi kecil)
```

Tidak punya Node.js? Di `index.html`, hapus baris `tailwind.css` dan aktifkan dua baris `<script>` CDN di bawahnya. Cara ini butuh internet.

## Kredit

Fan-made, tidak terkait ATLUS. Persona 5 Royal © ATLUS / SEGA. Ilustrasi Joker, Makoto, latar kota, dan lagu Persona 5 milik ATLUS atau pemilik haknya masing-masing. Font asli Persona 5 tidak dirilis publik, jadi dipakai font gratis yang mirip (lisensi SIL Open Font License).
