# Koleksi Website Bucin

Kumpulan 8 website romantis interaktif yang dibangun memakai HTML5, CSS3, dan Vanilla JavaScript (ES2022). Tidak ada framework, backend, atau database di dalamnya, jadi semua halaman bisa langsung dibuka lewat browser HP Android maupun iPhone dan gratis ditayangkan melalui GitHub Pages.

## Isi Proyek

- `index.html` — Portal katalog untuk memilih 8 tema sekaligus mengubah nama pasangan, nama pengirim, nomor WhatsApp, dan tanggal jadian secara langsung.
- `shared/config.js` — Data bawaan terpusat yang dipakai oleh seluruh halaman.
- `shared/personalize.js` — Helper pembacaan parameter URL, `localStorage`, tautan WhatsApp, dan efek partikel ringan.
- `01-website-romantis/` — Halaman romantis utama berisi 38 kalimat acak, kartu jahil, amplop rahasia, mini game matematika cinta, tombol kejutan, dan musik box Web Audio.
- `02-kata-cinta/` — Jurnal malam bernuansa burgundy dan krem dengan filter suasana, kartu favorit tersimpan, serta tombol salin.
- `03-ucapan-pagi/` — Kartu ceria yang menyesuaikan sapaan otomatis berdasarkan jam di HP, lengkap dengan checklist perhatian harian.
- `04-anniversary/` — Penghitung waktu real-time sejak tanggal jadian dan garis waktu momen penting.
- `05-surprise/` — Empat kotak kado interaktif berisi voucher kencan yang bisa langsung diklaim lewat WhatsApp.
- `06-tebak-tebakan/` — Kuis cinta 7 pertanyaan dengan skor langsung dan komentar lucu.
- `07-love-letter/` — Surat di atas kertas klasik dengan segel lilin yang bisa dipecahkan dan efek mesin ketik bertahap.
- `08-album-kenangan/` — Galeri polaroid dengan lightbox dan fitur tambah foto lokal dari galeri HP.

## Cara Personalisasi

Kamu punya dua pilihan.

Cara pertama lewat kode: buka `shared/config.js`, lalu ubah bagian `partnerName`, `senderName`, `whatsappNumber` (format kode negara tanpa `+`, misalnya `6282214442021`), `anniversaryDate` (format `YYYY-MM-DD`), serta daftar `photos`. Simpan perubahan tersebut sebelum mengunggah ulang ke GitHub.

Cara kedua tanpa menyentuh kode: setelah website online, buka halaman utama (`index.html`), isi formulir **Personalisasi Cepat**, klik **Simpan Personalisasi**, lalu tekan **Salin Link Personal**. Tautan yang tersalin membawa parameter `?to=...&from=...&wa=...&date=...`, sehingga pacarmu langsung melihat namanya sendiri saat membuka link.

## Menjalankan di Perangkat Lokal

Karena proyek ini memakai ES Modules (`<script type="module">`), beberapa browser memblokir pemuatan modul jika file dibuka langsung dengan alamat `file://`. Jalankan server statis sederhana:

```bash
python3 -m http.server 8000
```

Setelah itu buka `http://localhost:8000` di browser.

## Publikasi Gratis ke GitHub Pages

1. Buat repository baru di GitHub dengan visibilitas **Public** (contoh nama: `koleksi-website-bucin`).
2. Unggah seluruh isi folder proyek ini ke repository tersebut; pastikan `index.html`, folder `shared/`, dan folder `01-website-romantis/` sampai `08-album-kenangan/` berada di tingkat paling luar (root) repository.
3. Buka tab **Settings** pada repository, lalu pilih menu **Pages** di sisi kiri.
4. Pada bagian **Build and deployment**, ubah **Source** ke **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1 sampai 2 menit, kemudian refresh halaman **Settings > Pages**. Alamat publik websitemu akan muncul dalam format `https://username.github.io/koleksi-website-bucin/`.

Untuk memperbarui isi halaman di kemudian hari, cukup edit atau unggah ulang file yang berubah di branch `main`; GitHub Pages akan otomatis menayangkan versi terbaru dalam hitungan menit.
