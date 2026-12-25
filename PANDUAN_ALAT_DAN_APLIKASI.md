# Panduan Alat & Penggunaan Aplikasi Sahabat Tani

Dokumen ini menjelaskan cara mengoperasikan perangkat keras **Sahabat Tani Smart Soil Tester (ESP32)** serta panduan lengkap menggunakan aplikasi web **Sahabat Tani**.

---

## 1. Panduan Perangkat Keras (Alat Ukur Tanah IoT)

### A. Tombol & Indikator Alat
- **Tombol Putih (`POWER`)**: Menyalakan atau mematikan perangkat (disertai animasi lampu & nada *startup/shutdown*).
- **Tombol Hijau (`UKUR`)**: Melakukan pembacaan sensor tanah secara langsung (pH, Kelembapan, Suhu, dan NPK/EC) serta mengirim data ke Firebase.
- **Tombol Biru (`KAL`)**: Masuk ke mode kalibrasi sensor di lapangan.
- **Tombol Kuning (`PETAK`)**: Berpindah antar petak lahan yang sudah disinkronkan dari aplikasi/Firebase.
- **Layar OLED**: Menampilkan nama petak aktif, nilai pH, status (*Asam / Ideal / Basa*), kelembapan (%), dan suhu (°C).

### B. Cara Pengukuran di Lapangan
1. Nyalakan alat dengan menekan tombol **POWER**.
2. Pilih petak lahan yang sedang diukur menggunakan tombol **PETAK**.
3. Tancapkan probe sensor ke dalam tanah sedalam **10–15 cm** (pastikan tanah tidak berongga dan menyentuh probe dengan baik).
4. Tekan tombol **UKUR**, tunggu beberapa detik hingga pembacaan stabil dan data terkirim ke aplikasi.

---

## 2. Panduan Aplikasi Web (`sahabat-tani-pro.pages.dev`)

### A. Tab Beranda
- **Status Koneksi & Terakhir Update**: Menunjukkan apakah alat sedang aktif mengirim data real-time.
- **Kartu Telemetri**: Menampilkan busur gauge **pH Tanah**, **Suhu Tanah** (dengan grafik mini), **Kelembapan Tanah**, dan **Nutrisi NPK**.
- **Kondisi Lahan & Petak Sawah**: Ringkasan kondisi masing-masing petak yang terdaftar.

### B. Tab Analisis
- **Skor Kesehatan Tanah**: Menampilkan skor `0–100` beserta penampang tanah 3D dinamis (tetesan air saat basah, retakan/gelombang panas saat kering).
- **Analisis Cepat Sahabat Tani**: Ringkasan kondisi tanah saat ini dan saran tindakan awal.

### C. Tab Rekomendasi
1. **Rekomendasi Tanaman Cocok**: Menampilkan 3 tanaman paling sesuai berdasarkan **pH tanah** dan **Ketinggian Daerah (MDPL)**.
2. **Pengaturan Lahan & Fase Tanaman**:
   - Atur **Luas Lahan** (`m²` atau `Tumbak`), **Tekstur Tanah**, **Ketinggian Daerah (MDPL)** (otomatis terdeteksi dari GPS/jaringan HP saat halaman dibuka, atau klik *Deteksi GPS HP*), **Target Tanaman Pilihan**, dan **Fase Umur Tanaman**.
3. **Cek Gejala Daun di Lapangan**: Pilih gejala (*Menguning*, *Kerdil*, *Layu*) untuk mendapatkan saran penanganan cepat.
4. **Panduan Semprot & Anti-Resistensi Hama**:
   - Pilih jenis serangan hama/penyakit (*Ulat/Lubang*, *Kutu/Keriting*, *Jamur/Bercak*, *Wereng/Batang*).
   - Aplikasi otomatis menghitung kebutuhan tangki semprot (16L) dan menerapkan **rotasi bahan aktif (IRAC/FRAC)** agar hama tidak kebal.
   - Gunakan tombol **Catat Sudah Semprot** atau **Masih Membandel (Ganti Obat)** untuk evaluasi di petak tersebut.

### D. Tab Riwayat
- **Tambah & Kelola Petak**: Menambah, mengedit, atau menghapus petak lahan beserta target pH dan luasnya (tersinkronisasi ke alat IoT).
- **Peta Lahan & Laporan per Petak**: Memantau riwayat pengukuran dan catatan lapangan offline di HP.

### E. Konsultasi Sahabat Tani (Tombol Mengambang)
- Klik tombol **Tanya Sahabat Tani** untuk berkonsultasi langsung via ketik atau **rekam suara** (mikrofon).
- Konsultan otomatis membaca seluruh data sensor, luas lahan, tekstur tanah, fase tanaman, dan ketinggian MDPL Anda.

### F. Mode Laboratorium (Fitur Advanced)
- Disembunyikan secara default untuk pengguna umum.
- Untuk mengaktifkan: klik ikon **Lab (tabung reaksi)** di header kanan atas, lalu masukkan PIN **`2026`**.
- Fitur meliputi: **Kalibrasi Sensor**, **Simpan Sampel Uji Lab Resmi (`LAB-YYYYMMDD-XXX`)**, **Tabel Evaluasi Baku Mutu Tanah**, **Perbandingan Uji (Before vs After)**, dan **Cetak Laporan Lab (PDF)**.
