/* =========================================================
   SCRIPT UTAMA WEBSITE PROFIL ORGANISASI KEMAHASISWAAN (HIMSI)
   Menerapkan: JavaScript Dasar, Array & Loop, DOM, Event Handling,
               jQuery (Selector, Manipulasi, Event, Efek), & AJAX JSON
   ========================================================= */

// 1. VARIABEL, ARRAY & LOCALSTORAGE UNTUK PENGELOLAAN DATA ASPIRASI
const STORAGE_KEY = "himsi_aspirasi_data_v1";
let daftarAspirasi = [];
let dataProkerCache = [];

// Fungsi memuat data awal dari localStorage atau data contoh bawaan
function inisialisasiDataAspirasi() {
  const tersimpan = localStorage.getItem(STORAGE_KEY);
  if (tersimpan) {
    daftarAspirasi = JSON.parse(tersimpan);
  } else {
    daftarAspirasi = [
      {
        id: 17340001,
        nama: "Siti Rahmawati",
        email: "siti.rahma@unpam.ac.id",
        telepon: "081298765432",
        kategori: "Usulan Workshop / Pelatihan",
        tanggal: "2027-01-15",
        pesan: "Mohon diadakan pelatihan Git, GitHub, dan deployment website bagi mahasiswa semester awal."
      }
    ];
    simpanKeLocalStorage();
  }
}

function simpanKeLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarAspirasi));
}

// 2. MANIPULASI DOM & PERULANGAN UNTUK MENAMPILKAN DATA ASPIRASI
function renderTabelAspirasi() {
  const tbody = document.getElementById("aspirasiBody");
  const emptyState = document.getElementById("emptyState");
  const statAspirasi = document.getElementById("statAspirasi");

  // Bersihkan isi tabel sebelumnya
  tbody.innerHTML = "";
  statAspirasi.textContent = daftarAspirasi.length;

  if (daftarAspirasi.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  // Perulangan for untuk merender baris data
  for (let i = 0; i < daftarAspirasi.length; i++) {
    const item = daftarAspirasi[i];

    // Penggunaan continue apabila data tidak valid/kosong
    if (!item || !item.nama) {
      continue;
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>
        <strong>${escapeHTML(item.nama)}</strong><br />
        <small>${escapeHTML(item.email)}</small><br />
        <small>WA: ${escapeHTML(item.telepon)}</small>
      </td>
      <td>
        <span class="status-pill status-upcoming">${escapeHTML(item.kategori)}</span><br />
        <small>Target: ${escapeHTML(item.tanggal)}</small>
      </td>
      <td>${escapeHTML(item.pesan)}</td>
      <td>
        <button type="button" class="btn btn-danger btn-sm btn-hapus-item" data-id="${item.id}">
          Hapus
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  }
}

// Mencegah XSS sederhana saat menampilkan input pengguna ke DOM
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 3. VALIDASI FORMULIR & EVENT HANDLING (addEventListener)
function validasiFormInput(nama, email, telepon, kategori, tanggal, pesan) {
  let valid = true;

  // Reset pesan error sebelumnya
  const fields = ["Nama", "Email", "Telepon", "Kategori", "Tanggal", "Pesan"];
  for (let i = 0; i < fields.length; i++) {
    document.getElementById("err" + fields[i]).textContent = "";
  }
  document.querySelectorAll("#formAspirasi input, #formAspirasi select, #formAspirasi textarea")
    .forEach((el) => el.classList.remove("input-invalid"));

  // Validasi Nama
  if (nama.trim().length < 3) {
    document.getElementById("errNama").textContent = "Nama lengkap wajib diisi minimal 3 karakter.";
    document.getElementById("namaMahasiswa").classList.add("input-invalid");
    valid = false;
  }

  // Validasi Format Email dengan Regex
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!polaEmail.test(email.trim())) {
    document.getElementById("errEmail").textContent = "Format email tidak valid (contoh: nama@domain.com).";
    document.getElementById("emailMahasiswa").classList.add("input-invalid");
    valid = false;
  }

  // Validasi Nomor Telepon (angka saja, 10 - 14 digit)
  const polaTelepon = /^[0-9]{10,14}$/;
  if (!polaTelepon.test(telepon.trim())) {
    document.getElementById("errTelepon").textContent = "Nomor telepon harus berupa 10–14 digit angka tanpa spasi.";
    document.getElementById("teleponMahasiswa").classList.add("input-invalid");
    valid = false;
  }

  // Validasi Kategori
  if (kategori === "") {
    document.getElementById("errKategori").textContent = "Silakan pilih salah satu kategori layanan/kegiatan.";
    document.getElementById("kategoriAspirasi").classList.add("input-invalid");
    valid = false;
  }

  // Validasi Tanggal
  if (tanggal === "") {
    document.getElementById("errTanggal").textContent = "Target tanggal pelaksanaan wajib dipilih.";
    document.getElementById("tanggalKegiatan").classList.add("input-invalid");
    valid = false;
  }

  // Validasi Detail Pesan
  if (pesan.trim().length < 15) {
    document.getElementById("errPesan").textContent = "Detail aspirasi minimal berisi 15 karakter.";
    document.getElementById("pesanAspirasi").classList.add("input-invalid");
    valid = false;
  }

  return valid;
}

function tampilkanNotifikasiForm(pesan, tipe) {
  const alertBox = document.getElementById("formAlert");
  alertBox.textContent = pesan;
  alertBox.className = "alert " + (tipe === "success" ? "alert-success" : "alert-error");
}

// 4. INISIALISASI EVENT JAVASCRIPT MURNI (DOMContentLoaded)
document.addEventListener("DOMContentLoaded", function () {
  inisialisasiDataAspirasi();
  renderTabelAspirasi();

  // Toggle Menu Mobile
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Event input real-time untuk penghitung karakter textarea
  const textareaPesan = document.getElementById("pesanAspirasi");
  const charCount = document.getElementById("charCount");
  textareaPesan.addEventListener("input", function () {
    charCount.textContent = textareaPesan.value.length;
  });

  // Event submit formulir dengan preventDefault()
  const formAspirasi = document.getElementById("formAspirasi");
  formAspirasi.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("namaMahasiswa").value;
    const email = document.getElementById("emailMahasiswa").value;
    const telepon = document.getElementById("teleponMahasiswa").value;
    const kategori = document.getElementById("kategoriAspirasi").value;
    const tanggal = document.getElementById("tanggalKegiatan").value;
    const pesan = document.getElementById("pesanAspirasi").value;

    const isValid = validasiFormInput(nama, email, telepon, kategori, tanggal, pesan);

    if (!isValid) {
      tampilkanNotifikasiForm("Gagal mengirim! Mohon periksa kembali kolom yang bertanda merah.", "error");
      return;
    }

    // Tambahkan objek baru ke dalam array
    const aspirasiBaru = {
      id: Date.now(),
      nama: nama.trim(),
      email: email.trim(),
      telepon: telepon.trim(),
      kategori: kategori,
      tanggal: tanggal,
      pesan: pesan.trim()
    };

    daftarAspirasi.unshift(aspirasiBaru);
    simpanKeLocalStorage();
    renderTabelAspirasi();

    formAspirasi.reset();
    charCount.textContent = "0";
    tampilkanNotifikasiForm("Berhasil! Aspirasi / usulan kegiatan Anda telah ditambahkan ke daftar.", "success");
  });

  // Event reset form
  document.getElementById("btnResetForm").addEventListener("click", function () {
    charCount.textContent = "0";
    document.getElementById("formAlert").className = "alert hidden";
  });

  // Event hapus semua data
  document.getElementById("btnHapusSemua").addEventListener("click", function () {
    if (daftarAspirasi.length === 0) {
      tampilkanNotifikasiForm("Daftar aspirasi sudah kosong.", "error");
      return;
    }
    if (confirm("Apakah Anda yakin ingin menghapus seluruh daftar aspirasi?")) {
      daftarAspirasi = [];
      simpanKeLocalStorage();
      renderTabelAspirasi();
      tampilkanNotifikasiForm("Seluruh data aspirasi berhasil dihapus.", "success");
    }
  });
});

// 5. PENERAPAN JQUERY (SELECTOR, MANIPULASI, EVENT, EFEK, & AJAX JSON)
$(document).ready(function () {

  // A. Efek tampilan .slideToggle() pada Sejarah Singkat
  $("#btnToggleSejarah").on("click", function () {
    $("#boxSejarah").slideToggle(300);
  });

  // B. Event .mouseenter() & .mouseleave() pada kartu pengurus
  $(".member-card").on("mouseenter", function () {
    $(this).addClass("card-highlight");
  }).on("mouseleave", function () {
    $(this).removeClass("card-highlight");
  });

  // C. Filter kartu kepengurusan menggunakan jQuery .fadeIn() / .hide()
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    const kategori = $(this).data("filter");
    if (kategori === "all") {
      $(".member-card").fadeIn(250);
    } else {
      $(".member-card").hide();
      $('.member-card[data-category="' + kategori + '"]').fadeIn(250);
    }
  });

  // D. Delegasi event dinamis .on() untuk tombol Hapus per baris pada tabel aspirasi
  $("#aspirasiBody").on("click", ".btn-hapus-item", function () {
    const idTarget = Number($(this).data("id"));
    const baris = $(this).closest("tr");

    // Efek fadeOut sebelum elemen dihapus dengan .remove()
    baris.fadeOut(250, function () {
      baris.remove();
      // Hapus dari array menggunakan perulangan & break
      for (let i = 0; i < daftarAspirasi.length; i++) {
        if (daftarAspirasi[i].id === idTarget) {
          daftarAspirasi.splice(i, 1);
          break;
        }
      }
      simpanKeLocalStorage();
      renderTabelAspirasi();
      tampilkanNotifikasiForm("Satu data aspirasi berhasil dihapus dari daftar.", "success");
    });
  });

  // E. Pengambilan data Program Kerja menggunakan jQuery AJAX ($.ajax) dari file JSON
  function muatDataProgramKerja() {
    const $status = $("#ajaxStatus");
    $status
      .removeClass("hidden alert-success alert-error")
      .addClass("alert-success")
      .text("Sedang mengambil data program kerja dari server JSON...");

    $.ajax({
      url: "data/program_kerja.json",
      method: "GET",
      dataType: "json",
      success: function (response) {
        dataProkerCache = response;
        tampilkanBarisProker(dataProkerCache);
        $("#statProker").text(dataProkerCache.length);

        $status
          .removeClass("alert-error")
          .addClass("alert-success")
          .hide()
          .fadeIn(300)
          .html("<strong>Sukses!</strong> Berhasil memuat " + dataProkerCache.length + " program kerja dari <code>data/program_kerja.json</code> tanpa memuat ulang halaman.");
      },
      error: function (xhr, status, error) {
        $status
          .removeClass("alert-success")
          .addClass("alert-error")
          .hide()
          .fadeIn(300)
          .html("<strong>Gagal memuat data JSON!</strong> Pastikan website dijalankan melalui Local Server (seperti VS Code Live Server / GitHub Pages). Detail: " + error);
      }
    });
  }

  function tampilkanBarisProker(listData) {
    const $tbody = $("#prokerBody");
    $tbody.empty();

    if (listData.length === 0) {
      $tbody.append('<tr><td colspan="6" style="text-align:center;">Data program kerja tidak ditemukan.</td></tr>');
      return;
    }

    $.each(listData, function (index, item) {
      let badgeClass = "status-upcoming";
      if (item.status === "Terlaksana") {
        badgeClass = "status-done";
      } else if (item.status === "Berjalan") {
        badgeClass = "status-progress";
      }

      const rowHtml = `
        <tr>
          <td><strong>${escapeHTML(item.id)}</strong></td>
          <td>${escapeHTML(item.nama)}</td>
          <td>${escapeHTML(item.divisi)}</td>
          <td>${escapeHTML(item.periode)}</td>
          <td><span class="status-pill ${badgeClass}">${escapeHTML(item.status)}</span></td>
          <td>${escapeHTML(item.deskripsi)}</td>
        </tr>
      `;
      $tbody.append(rowHtml);
    });
  }

  // Muat otomatis saat halaman dibuka & saat tombol diklik
  muatDataProgramKerja();

  $("#btnLoadProker").on("click", function () {
    muatDataProgramKerja();
  });

  // Pencarian real-time program kerja menggunakan event .keyup()
  $("#searchProker").on("keyup", function () {
    const keyword = $(this).val().toLowerCase().trim();
    const hasilFilter = dataProkerCache.filter(function (item) {
      return (
        item.nama.toLowerCase().includes(keyword) ||
        item.divisi.toLowerCase().includes(keyword) ||
        item.status.toLowerCase().includes(keyword)
      );
    });
    tampilkanBarisProker(hasilFilter);
  });
});
