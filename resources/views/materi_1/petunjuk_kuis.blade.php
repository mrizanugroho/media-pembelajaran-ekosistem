<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Materi 1 | Petunjuk Kuis</title>

  <!-- CSS & JS UNIVERSAL -->
  <link rel="stylesheet" href="../css/style_materi1.css" />
  <script defer src="../js/script_materi1.js"></script>
</head>

<body data-page="quiz-intro">

<!-- ===== SIDEBAR ===== -->
<aside class="sidebar">
  <button class="btn-back" onclick="window.location.href='halaman_materi1.2.html'">
    ⬅ Kembali
  </button>

  <h2>🌿 <br><span>Materi 1:</span><br>Ekosistem</h2>

  <nav class="nav-menu">
    <a href="halaman_tujuan_apersepsi.html" class="nav-item">
      🎯 Tujuan & Apersepsi
    </a>
    <a href="halaman_materi1.html" class="nav-item">
      📘 Materi Biotik
    </a>
    <a href="halaman_materi1.2.html" class="nav-item">
      📘 Materi Abiotik
    </a>
    <a href="petunjuk_kuis.html" class="nav-item active">
      🧩 Kuis
    </a>
    <a href="#" class="nav-item locked">💭 Refleksi 🔒</a>
    <a href="#" class="nav-item locked">🧠 Evaluasi 🔒</a>
  </nav>

  <!-- PROGRESS -->
  <div class="sidebar-progress-box">
    <div class="progress-label">Progress Belajar</div>
    <div class="sidebar-progress-track">
      <div class="sidebar-progress-fill" id="progress-fill"></div>
    </div>
    <div class="sidebar-progress-percent" id="progress-percent">0%</div>
  </div>
</aside>

<!-- ===== KONTEN UTAMA ===== -->
<main class="content">

  <!-- HEADER -->
  <header class="header">
    <h1>📝 Petunjuk Mengerjakan Kuis</h1>
  </header>

  <!-- ===== PETUNJUK ===== -->
<section class="content-box">
  <h3>📌 Petunjuk Mengerjakan Kuis</h3>

  <p class="lead">
    Pada materi ini, kamu akan mengerjakan <strong>dua jenis kuis</strong> dengan
    bentuk soal yang berbeda. Bacalah petunjuk berikut agar kamu dapat
    mengerjakan setiap kuis dengan baik.
  </p>

  <h4>🧩 Kuis 1 – Pilihan Ganda</h4>
  <ol>
    <li>Kuis 1 terdiri dari <strong>10 soal pilihan ganda</strong>.</li>
    <li>Soal ditampilkan <strong>satu per satu</strong>, seperti pada ujian berbasis komputer (CBT).</li>
    <li>Gunakan <strong>nomor soal</strong> di bagian atas untuk berpindah soal.</li>
    <li>Pilih <strong>satu jawaban yang paling tepat</strong> pada setiap soal.</li>
    <li>
      Kamu dapat menekan tombol <strong>“Tandai Ragu-ragu”</strong> jika masih
      belum yakin dengan jawabanmu.
    </li>
    <li>
      Soal yang sudah dijawab akan ditandai dengan <strong>warna hijau</strong>,
      sedangkan soal ragu-ragu akan ditandai dengan <strong>warna oranye</strong>.
    </li>
    <li>
      Tombol <strong>“Selesai Menjawab”</strong> hanya dapat diklik jika
      semua soal telah dijawab.
    </li>
  </ol>

  <h4>🧲 Kuis 2 – Drag and Drop</h4>
  <ol>
    <li>
      Pada Kuis 2, kamu akan mengerjakan soal dengan cara
      <strong>menyeret (drag) dan melepaskan (drop)</strong> objek.
    </li>
    <li>
      Tugasmu adalah <strong>mengelompokkan komponen ekosistem</strong>
      ke dalam kategori <strong>Biotik</strong> dan <strong>Abiotik</strong>.
    </li>
    <li>
      Seret setiap objek ke kolom yang sesuai dengan jenisnya.
    </li>
    <li>
      Pastikan semua objek sudah ditempatkan sebelum menekan tombol
      <strong>“Periksa Jawaban”</strong>.
    </li>
  </ol>

  <p>
    Kerjakan setiap kuis dengan <strong>teliti, jujur, dan mandiri</strong>.
    Jika kamu sudah siap, silakan klik tombol <strong>“Mulai Kuis”</strong>
    di bawah ini. Semangat mengerjakan! 💪😊
  </p>
</section>


  <!-- ===== CTA ===== -->
  <div class="done-section">
    <a href="{{ route('materi1.quiz1') }}" class="btn-selesai">
      ▶️ Mulai Kuis
    </a>
  </div>

</main>
</body>
</html>
