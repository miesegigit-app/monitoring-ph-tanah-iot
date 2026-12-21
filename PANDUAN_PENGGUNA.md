# Panduan Penggunaan Alat & Aplikasi Sahabat Tani

Dokumen ini adalah panduan lengkap dan siap cetak untuk pengguna baru dalam mengoperasikan alat cek kesehatan tanah **Sahabat Tani** di lapangan maupun melalui simulasi.

---

## 1. Mengenal Bagian Alat
- **Layar OLED**: Menampilkan **Nama Petak Aktif** di baris paling atas, angka **pH**, **Suhu Tanah (°C)**, **Kelembapan (%)**, **Status NPK**, dan status **Wi-Fi**.
- **Lampu Indikator (LED)**:
  - **Merah**: Tanah **Asam** (`pH < 6.5`) — perlu kapur dolomit.
  - **Hijau**: Tanah **Ideal / Netral** (`pH 6.5 – 7.5`) — siap tanam/pupuk.
  - **Biru**: Tanah **Basa** (`pH > 7.5`) — perlu kompos/organik.
- **Tombol Putih (`POWER` — Gaya Drone)**:
  - **Tekan 1x**: Mengecek sisa **Baterai (%)** di layar OLED.
  - **Tekan 1x lalu Tahan**: **Menyalakan** (lampu menyala satu per satu: Merah → Hijau → Biru) atau **Mematikan** alat (lampu mati satu per satu: Biru → Hijau → Merah, lalu layar mati).
- **Tombol Hijau (`UKUR`)**:
  - **Tekan singkat**: Mengukur kondisi tanah saat itu juga, menyalakan LED/Buzzer, dan mengirim data ke Firebase (atau menyimpannya ke MicroSD `/queue.txt` jika sedang tidak ada sinyal).
- **Tombol Kuning (`PETAK`)**:
  - **Tekan singkat**: Berpindah ke petak lahan berikutnya (*Petak Utara, Selatan, Timur, Barat, Tengah*, atau daftar petak yang diatur dari HP).
  - **Tahan 3 detik**: Mengaktifkan / membisukan suara **Buzzer** (`Buzzer: AKTIF` / `Buzzer: SENYAP`).
- **Tombol Biru (`KAL pH7`)**:
  - **Tekan singkat**: Kalibrasi titik netral (`pH 7.0`) — celupkan sensor ke air bersih/netral terlebih dahulu (seperti tombol *Tare* pada timbangan).
  - **Tahan 5 detik**: **Reset Wi-Fi** untuk menghapus Wi-Fi lama dan mengatur Wi-Fi baru lewat HP.
- **Slot MicroSD**: Menyimpan daftar petak (`/lahan.txt`) dan antrean data *offline* (`/queue.txt`) saat di sawah tidak ada sinyal.

---

## 2. Setup Pertama Kali & Reset Wi-Fi (Tanpa Coding)
1. Nyalakan alat. Jika belum mengenal Wi-Fi, alat memancarkan Wi-Fi bernama **`SahabatTani-Setup`**.
2. Buka **Pengaturan Wi-Fi di HP**, sambungkan ke `SahabatTani-Setup`.
3. Halaman pengaturan akan muncul di HP—pilih Wi-Fi/Hotspot yang tersedia, masukkan password, lalu klik **Simpan**.
4. Jika suatu saat lupa password atau ganti hotspot, cukup **tahan tombol biru (`KAL pH7`) selama 5 detik** hingga layar menampilkan `Reset WiFi...`.

---

## 3. Cara Menggunakan Aplikasi di HP
Buka alamat aplikasi di browser HP:
**https://miesegigit-app.github.io/monitoring-ph-tanah-iot/web_app/**

Aplikasi memiliki **3 Menu Utama** di bagian bawah layar:
1. **Menu `Ukur`**:
   - Pilih **Jenis Tanaman** (14 komoditas dalam 4 kategori: *Pangan, Hortikultura, Sayuran, Buah & Kebun*).
   - Pilih **Umur / Fase Tanaman** (*Pra-Tanam, Vegetatif, Berbunga/Berbuah*) — rentang umur otomatis menyesuaikan tanaman yang dipilih.
   - Lihat **Angka pH**, **Skor Kesehatan (0–100)**, **Kelembapan**, **Nutrisi NPK**, dan **Saran Perawatan Bertahap** (lengkap dengan takaran kapur dolomit).
   - Tekan **Bacakan Saran** untuk mendengarkan panduan lewat suara, atau **Simpan Catatan**.
2. **Menu `Periksa Daun`**:
   - Sentuh gambar kondisi daun (*Menguning, Kerdil, atau Layu*) untuk mendapatkan diagnosis cepat sesuai data sensor.
3. **Menu `Catatan`**:
   - **Kelola Daftar Petak**: Tambah atau hapus nama petak lahan (otomatis disinkronkan ke alat lewat Firebase).
   - **Pengaturan Lahan**: Isi **Luas Lahan** (`m²` / `Tumbak`) dan **Jenis Tekstur Tanah** (*Berpasir, Lempung, Liat, Gambut*) agar perhitungan kapur dolomit sangat presisi.
   - **Laporan Kalkulasi per Petak**: Melihat rata-rata pH dan status setiap petak yang diukur oleh alat.

---

## 4. Tips Perawatan Alat
- Bersihkan ujung probe sensor dengan air bersih dan lap kering setiap selesai digunakan.
- Simpan alat di tempat kering dan tidak terkena hujan langsung.
