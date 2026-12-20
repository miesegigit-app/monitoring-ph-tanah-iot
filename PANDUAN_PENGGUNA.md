# Panduan Penggunaan Alat & Aplikasi Sahabat Tani

Dokumen ini dibuat sebagai panduan singkat dan mudah dipahami untuk pengguna baru dalam mengoperasikan alat cek kesehatan tanah **Sahabat Tani** di lapangan maupun melalui simulasi.

---

## 1. Mengenal Bagian Alat
- **Layar OLED**: Menampilkan angka **pH**, **Suhu Tanah (°C)**, **Kelembapan (%)**, **Status NPK**, dan status **Wi-Fi**.
- **Lampu Indikator (LED)**:
  - **Merah**: Tanah **Asam** (`pH < 6.5`) — perlu kapur dolomit.
  - **Hijau**: Tanah **Ideal / Netral** (`pH 6.5 – 7.5`) — siap tanam/pupuk.
  - **Biru**: Tanah **Basa** (`pH > 7.5`) — perlu kompos/organik.
- **Tombol Hijau (`UKUR`)**: Tekan untuk langsung membaca kondisi tanah dan mengirim data ke HP (alat juga membaca otomatis setiap 3 detik).
- **Tombol Biru (`KAL pH7`)**: Tekan untuk kalibrasi titik netral (`pH 7.0`) jika pembacaan dirasa bergeser.
- **Suara Buzzer**: Bunyi 1x saat pengukuran selesai, atau 2x jika tanah terlalu asam/kritis (`pH < 5.0`).

---

## 2. Cara Menggunakan di Lapangan
1. Nyalakan alat (atau nyalakan **Hotspot HP** jika ingin mengirim data ke aplikasi web).
2. Tancapkan probe sensor ke tanah yang agak lembap (hindari tanah yang terlalu kering/berbatu).
3. Tunggu hingga tulisan `WiFi: OK` muncul di layar OLED.
4. Tekan tombol **UKUR**, lalu lihat hasilnya di layar OLED atau langsung dari HP Anda.

---

## 3. Cara Menggunakan Aplikasi di HP
Buka alamat aplikasi di browser HP:
**https://miesegigit-app.github.io/monitoring-ph-tanah-iot/web_app/**

Aplikasi dibagi menjadi **3 Menu Utama** di bagian bawah layar:
1. **Menu `Ukur`**:
   - Pilih **Jenis Tanaman** yang sedang ditanam (*Padi Sawah, Cabai, Tomat, Jagung, atau Sayuran Daun*).
   - Lihat **Angka pH**, **Skor Kesehatan Tanah (0–100)**, **Kelembapan**, dan **Nutrisi NPK**.
   - Baca kotak **Saran Perawatan** (lengkap dengan takaran kapur dolomit jika tanah asam).
   - Tekan **Bacakan Saran** jika ingin mendengarkan panduan lewat suara, atau **Simpan Catatan** untuk menyimpan hasil ukur ke HP.
2. **Menu `Periksa Daun`**:
   - Sentuh gambar daun yang paling mirip dengan kondisi tanaman di sawah (*Menguning*, *Kerdil*, atau *Layu*) untuk melihat saran penanganannya.
3. **Menu `Catatan`**:
   - Isi **Nama Petak** (misal: *Petak Utara*) dan **Luas Lahan** (`m²` atau `Tumbak`) agar takaran kapur dolomit dihitung otomatis.
   - Lihat seluruh riwayat pengukuran yang tersimpan aman di HP (tetap bisa dibuka meski tanpa sinyal).

---

## 4. Tips Perawatan Alat
- Bersihkan ujung probe sensor dengan air bersih dan lap kering setiap selesai digunakan.
- Simpan alat di tempat kering dan tidak terkena hujan langsung.
