# Website Profil Organisasi Kemahasiswaan (HIMSI UNPAM Serang)

Project Ujian Akhir Semester (UAS) Mata Kuliah **Pemrograman Web 1**  
Program Studi Sistem Informasi S-1 — Universitas Pamulang Kampus Serang  

---

## Identitas Mahasiswa
- **Nama Lengkap:** [Ahmad Priandana]
- **NIM:** [241091700283]
- **Kelas / Semester:** [05SISE003] / Semester 5
- **Nomor Absensi:** 3
- **Tema Proyek:** Website Profil Organisasi Kemahasiswaan

---

## Deskripsi & Tujuan Pengembangan Website
Website **HIMSI UNPAM Serang** merupakan portal informasi resmi Himpunan Mahasiswa Sistem Informasi (HIMSI) yang dirancang untuk memudahkan mahasiswa dan civitas akademika dalam mengakses informasi profil organisasi, visi dan misi, struktur kepengurusan, agenda program kerja, serta menyampaikan aspirasi maupun usulan kegiatan kemahasiswaan secara interaktif.

---

## Fitur Utama Website
1. **Halaman Utama & Navigasi Responsif:** Menggunakan elemen semantik HTML5 (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) dengan navigasi halus dan menu responsif untuk perangkat komputer maupun smartphone.
2. **Profil Organisasi, Visi & Misi:** Menampilkan identitas HIMSI, visi-misi, serta fitur interaktif buka/tutup sejarah singkat organisasi menggunakan efek jQuery `.slideToggle()`.
3. **Struktur Kepengurusan & Filter Divisi:** Menampilkan jajaran pengurus inti dengan efek hover interaktif dan filter kategori divisi menggunakan jQuery.
4. **Daftar Program Kerja Dinamis (AJAX JSON):** Mengambil dan menampilkan data program kerja dari file `data/program_kerja.json` secara asynchronous tanpa memuat ulang halaman menggunakan `$.ajax()`, dilengkapi fitur pencarian real-time.
5. **Formulir Aspirasi & Usulan Kegiatan:** Dilengkapi validasi input JavaScript (nama wajib diisi, validasi format email dengan regex, validasi nomor telepon 10–14 digit, pemilihan kategori, tanggal, dan minimal panjang pesan) serta notifikasi keberhasilan/kesalahan.
6. **Pengelolaan Data (Tambah & Hapus):** Data aspirasi disimpan dalam Array dan `localStorage` browser, ditampilkan dalam tabel dinamis, serta dapat dihapus per baris maupun seluruhnya.

---

## Teknologi yang Digunakan
- **HTML5:** Struktur halaman web semantik.
- **CSS3:** Tata letak modern menggunakan CSS Grid, Flexbox, CSS Variables, dan Media Queries untuk responsivitas.
- **JavaScript (ES6):** Variabel, tipe data, percabangan, fungsi, array, perulangan (`for`, `continue`, `break`), manipulasi DOM, dan `addEventListener()`.
- **jQuery (v3.7.1):** Selector ID/class/atribut, `.text()`, `.html()`, `.val()`, `.append()`, `.remove()`, `.slideToggle()`, `.fadeIn()`, `.fadeOut()`, `.mouseenter()`, `.mouseleave()`, `.keyup()`, dan delegasi event `.on()`.
- **AJAX & JSON:** Pengambilan data asynchronous dari `data/program_kerja.json`.

---

## Struktur Folder Proyek
```text
website_profil_ormawa_himsi/
├── index.html               # Halaman utama website profil organisasi
├── README.md                # Dokumentasi lengkap proyek untuk pengumpulan GitHub
├── css/
│   └── style.css            # Stylesheet tampilan dan responsivitas mobile/desktop
├── js/
│   └── script.js            # Logika JavaScript, DOM, validasi, jQuery, dan AJAX
└── data/
    └── program_kerja.json   # Sumber data JSON untuk daftar program kerja
```

---

## Petunjuk Menjalankan Website
Karena website menerapkan **AJAX (`$.ajax()`)** untuk membaca file lokal `data/program_kerja.json`, browser modern mewajibkan halaman diakses melalui protokol HTTP/HTTPS (bukan dibuka langsung via `file://` agar tidak terkena blokir CORS):

1. **Menggunakan VS Code Live Server (Direkomendasikan saat lokal):**
   - Buka folder proyek di Visual Studio Code.
   - Klik kanan pada file `index.html`, lalu pilih **Open with Live Server**.
2. **Menggunakan GitHub Pages (Online):**
   - Unggah seluruh file ke Repository GitHub.
   - Buka menu **Settings > Pages**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.

---

## Tautan Publikasi & Video Tutorial
- **Tautan Live Website (GitHub Pages):** `[Tempel Tautan GitHub Pages Anda di Sini]`
- **Tautan Video Tutorial (YouTube Unlisted / Google Drive):** `[Tempel Tautan Video Tutorial Anda di Sini]`

---

## Screenshot Tampilan Website
> *Catatan: Tambahkan gambar screenshot tampilan desktop, tampilan mobile, fitur AJAX, dan validasi formulir ke dalam folder `screenshots/` lalu tampilkan di bawah ini sebelum dikumpulkan.*

1. **Tampilan Halaman Utama (Desktop):** `![Beranda Desktop](c:\Users\HP\OneDrive\Pictures\Screenshots\Screenshot 2026-12-13 154551.png)`
2. **Tampilan Program Kerja (AJAX JSON):** `![Program Kerja AJAX](c:\Users\HP\OneDrive\Pictures\Screenshots\Screenshot 2026-12-13 154522.png)`
3. **Tampilan Formulir Aspirasi & Daftar Data:** `![Formulir & Daftar](c:\Users\HP\OneDrive\Pictures\Screenshots\Screenshot 2026-12-13 194353.png)`
4. **Tampilan Responsif (Smartphone):** `![Tampilan Mobile](screenshots/tampilan-mobile.png)`
echo "# Website-Profil-Organisasi-Kemahasiswaan" >> README.md
git init
git add README.md
git commit -m "fix: buat tampilan responsif smartphone"
git branch -M main
git remote add origin https://github.com/priandana-hub/Website-Profil-Organisasi-Kemahasiswaan.git
git push -u origin main
