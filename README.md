# Portfolio Web — Bayu Aji Wahyu Utomo

Website portofolio satu halaman berbasis **HTML, CSS, dan JavaScript murni** (tanpa perlu `npm install` atau *build step*) yang didesain ringkas agar cepat dibaca HR dan *user* teknik, lengkap dengan:
- Mode terang (*default*, ramah HR & cetak) dan tombol *dark mode*
- Tombol ganti bahasa **EN / ID**
- Ringkasan kandidat di layar utama (*Recruiter Snapshot*)
- Modal detail proyek dengan diagram blok/sketsa SVG (bisa langsung diganti foto asli)
- Tombol **Salin Email**, **Cetak Ringkasan**, dan slot tautan **CV PDF**
- Tampilan responsif (laptop maupun HP)

## Struktur Folder

```text
bayu-aji-portfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── PUT_YOUR_FILES_HERE.txt
```

## Cara Menjalankan di Antigravity IDE

1. Ekstrak file `bayu-aji-portfolio.zip`.
2. Buka folder `bayu-aji-portfolio` di **Antigravity IDE** (*File -> Open Folder*).
3. Pilih salah satu cara untuk menampilkan pratinjau:
   - **Cara 1 (Terminal lokal):** Buka terminal di Antigravity IDE, lalu jalankan:
     ```bash
     python -m http.server 5500
     ```
     Lalu buka `http://localhost:5500` di browser.
   - **Cara 2 (Ekstensi Live Server / Live Preview):** Klik kanan `index.html` -> **Open with Live Server**.
   - **Cara 3 (Tanpa server):** Langsung klik dua kali file `index.html` dari File Explorer.

## Cara Menambahkan Foto Asli & File CV PDF

Letakkan file asli kamu ke dalam folder `assets/`, lalu buka bagian paling atas file `script.js` dan isi path-nya:

```javascript
const SITE_MEDIA = {
  email: "bayuajiwahyuutama@gmail.com",
  profilePhoto: "assets/profile.jpg",
  cvPdfPath: "assets/CV_Bayu_Aji_Wahyu_Utomo.pdf",
  lineFollowerPhoto: "assets/line-follower.jpg",
  iotPondPhoto: "assets/iot-pond.jpg"
};
```

Selama nilai string masih kosong (`""`), website tetap tampil rapi menggunakan inisial `BA` dan diagram SVG bawaan tanpa error gambar rusak.

## Checklist Sebelum Link Dikirim ke HR

- [ ] **Verifikasi nomor HP:** Cek ulang apakah digit `0821-35996-2101` sudah benar (bagian tengahnya 5 digit).
- [ ] **Verifikasi link LinkedIn:** Pastikan akhiran URL `linkedin.com/in/bayu-aji-wahyu-utama` aktif dan mengarah ke profilmu.
- [ ] **Foto proyek asli:** Foto alat *Line Follower Robot* dan *IoT Pond Water Quality Monitoring* (plus tangkapan layar dashboard) akan sangat meningkatkan nilai teknis di mata rekruter.
- [ ] **Detail komponen Line Follower (opsional):** Kalau mau lebih tajam, tambahkan jenis mikrokontroler, sensor garis, motor driver, atau software CAD yang dipakai di `PROJECT_DETAILS` pada `script.js`.
- [ ] **File CV PDF:** Masukkan versi CV ATS 1 lembar ke `assets/CV_Bayu_Aji_Wahyu_Utomo.pdf` agar tombol `CV (PDF)` langsung bisa diunduh.

## Cara Hosting Gratis (Opsional)

Setelah selesai diedit dan dicek di Antigravity IDE, kamu bisa langsung *deploy* gratis lewat:
- **Netlify Drop:** Seret folder `bayu-aji-portfolio` ke `app.netlify.com/drop` -> langsung dapat link publik dalam hitungan detik.
- **GitHub Pages:** Upload isi folder ke repository GitHub, aktifkan *Settings -> Pages -> Branch: main*.
