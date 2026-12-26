// Data Jenis Tanaman & Logika Agronomi Terpadu (Modular)
window.CROPS_DATA = [
  // Pangan & Palawija
  { name: "Padi Sawah", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 33, minMoist: 65, maxMoist: 90, nNeed: 1.2, pNeed: 1.0, kNeed: 1.0 },
  { name: "Padi Gogo", min: 5.0, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 45, maxMoist: 75, nNeed: 1.1, pNeed: 1.0, kNeed: 1.0 },
  { name: "Jagung", min: 5.8, max: 7.0, alt: ["rendah", "sedang"], minTemp: 21, maxTemp: 32, minMoist: 45, maxMoist: 70, nNeed: 1.3, pNeed: 1.0, kNeed: 1.0 },
  { name: "Sorgum", min: 5.5, max: 7.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 35, minMoist: 30, maxMoist: 65, nNeed: 1.0, pNeed: 0.9, kNeed: 0.9 },
  { name: "Quinoa", min: 6.0, max: 8.5, alt: ["sedang", "tinggi"], minTemp: 12, maxTemp: 24, minMoist: 35, maxMoist: 60, nNeed: 1.0, pNeed: 0.9, kNeed: 1.0 },
  { name: "Barley", min: 6.0, max: 8.0, alt: ["sedang", "tinggi"], minTemp: 12, maxTemp: 24, minMoist: 40, maxMoist: 65, nNeed: 1.1, pNeed: 1.0, kNeed: 0.9 },
  { name: "Gandum", min: 6.0, max: 7.5, alt: ["tinggi"], minTemp: 14, maxTemp: 24, minMoist: 45, maxMoist: 65, nNeed: 1.2, pNeed: 1.0, kNeed: 0.9 },
  { name: "Jawawut", min: 5.5, max: 7.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 34, minMoist: 30, maxMoist: 60, nNeed: 0.9, pNeed: 0.8, kNeed: 0.9 },
  { name: "Kedelai", min: 6.0, max: 6.8, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 30, minMoist: 45, maxMoist: 70, nNeed: 0.6, pNeed: 1.1, kNeed: 1.1 },
  { name: "Edamame", min: 6.0, max: 6.8, alt: ["rendah", "sedang"], minTemp: 20, maxTemp: 30, minMoist: 50, maxMoist: 75, nNeed: 0.6, pNeed: 1.1, kNeed: 1.1 },
  { name: "Kacang Tanah", min: 5.8, max: 6.8, alt: ["rendah", "sedang"], minTemp: 24, maxTemp: 32, minMoist: 40, maxMoist: 65, nNeed: 0.6, pNeed: 1.1, kNeed: 1.1 },
  { name: "Kacang Hijau", min: 5.8, max: 7.0, alt: ["rendah", "sedang"], minTemp: 24, maxTemp: 33, minMoist: 35, maxMoist: 65, nNeed: 0.6, pNeed: 1.0, kNeed: 1.0 },
  { name: "Kacang Merah", min: 6.0, max: 7.0, alt: ["sedang", "tinggi"], minTemp: 18, maxTemp: 26, minMoist: 50, maxMoist: 70, nNeed: 0.7, pNeed: 1.1, kNeed: 1.1 },
  { name: "Kapri", min: 6.0, max: 7.0, alt: ["tinggi"], minTemp: 14, maxTemp: 22, minMoist: 55, maxMoist: 75, nNeed: 0.7, pNeed: 1.1, kNeed: 1.1 },
  { name: "Ercis", min: 6.0, max: 7.2, alt: ["tinggi"], minTemp: 13, maxTemp: 21, minMoist: 55, maxMoist: 75, nNeed: 0.7, pNeed: 1.1, kNeed: 1.1 },
  { name: "Singkong", min: 5.0, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 34, minMoist: 35, maxMoist: 65, nNeed: 0.8, pNeed: 0.8, kNeed: 1.3 },
  { name: "Ubi Jalar", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 21, maxTemp: 30, minMoist: 45, maxMoist: 70, nNeed: 0.8, pNeed: 0.9, kNeed: 1.3 },
  { name: "Talas", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 30, minMoist: 60, maxMoist: 85, nNeed: 0.9, pNeed: 0.9, kNeed: 1.2 },
  { name: "Porang", min: 6.0, max: 7.0, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 75, nNeed: 0.9, pNeed: 1.0, kNeed: 1.3 },
  { name: "Suweg", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 75, nNeed: 0.9, pNeed: 0.9, kNeed: 1.3 },
  { name: "Gembili", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 50, maxMoist: 75, nNeed: 0.8, pNeed: 0.9, kNeed: 1.3 },
  { name: "Bit", min: 6.0, max: 7.5, alt: ["sedang", "tinggi"], minTemp: 15, maxTemp: 24, minMoist: 55, maxMoist: 75, nNeed: 1.0, pNeed: 1.0, kNeed: 1.2 },
  // Sayuran, Daun & Rempah
  { name: "Cabai Merah", min: 6.0, max: 6.8, alt: ["rendah", "sedang"], minTemp: 21, maxTemp: 30, minMoist: 50, maxMoist: 75, nNeed: 1.1, pNeed: 1.1, kNeed: 1.2 },
  { name: "Cabai Rawit", min: 5.8, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 45, maxMoist: 75, nNeed: 1.1, pNeed: 1.1, kNeed: 1.2 },
  { name: "Paprika", min: 6.0, max: 6.8, alt: ["sedang", "tinggi"], minTemp: 18, maxTemp: 27, minMoist: 55, maxMoist: 75, nNeed: 1.1, pNeed: 1.1, kNeed: 1.3 },
  { name: "Tomat", min: 6.0, max: 6.8, alt: ["sedang", "tinggi"], minTemp: 18, maxTemp: 27, minMoist: 50, maxMoist: 75, nNeed: 1.0, pNeed: 1.2, kNeed: 1.2 },
  { name: "Bawang Merah", min: 5.6, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 45, maxMoist: 70, nNeed: 1.0, pNeed: 1.1, kNeed: 1.2 },
  { name: "Bawang Putih", min: 6.0, max: 7.0, alt: ["tinggi"], minTemp: 15, maxTemp: 23, minMoist: 50, maxMoist: 70, nNeed: 1.0, pNeed: 1.1, kNeed: 1.2 },
  { name: "Bawang Daun", min: 6.0, max: 7.0, alt: ["sedang", "tinggi"], minTemp: 16, maxTemp: 26, minMoist: 55, maxMoist: 75, nNeed: 1.2, pNeed: 1.0, kNeed: 1.1 },
  { name: "Prei", min: 6.0, max: 7.0, alt: ["sedang", "tinggi"], minTemp: 15, maxTemp: 24, minMoist: 55, maxMoist: 75, nNeed: 1.2, pNeed: 1.0, kNeed: 1.1 },
  { name: "Kucai", min: 6.0, max: 7.0, alt: ["rendah", "sedang", "tinggi"], minTemp: 18, maxTemp: 28, minMoist: 55, maxMoist: 75, nNeed: 1.2, pNeed: 1.0, kNeed: 1.0 },
  { name: "Kentang", min: 5.0, max: 6.5, alt: ["tinggi"], minTemp: 15, maxTemp: 22, minMoist: 55, maxMoist: 75, nNeed: 1.0, pNeed: 1.2, kNeed: 1.3 },
  { name: "Wortel", min: 5.5, max: 6.8, alt: ["tinggi", "sedang"], minTemp: 15, maxTemp: 23, minMoist: 50, maxMoist: 75, nNeed: 0.9, pNeed: 1.1, kNeed: 1.2 },
  { name: "Lobak", min: 5.8, max: 6.8, alt: ["sedang", "tinggi"], minTemp: 15, maxTemp: 24, minMoist: 50, maxMoist: 75, nNeed: 0.9, pNeed: 1.0, kNeed: 1.1 },
  { name: "Kacang Panjang", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 45, maxMoist: 70, nNeed: 0.7, pNeed: 1.1, kNeed: 1.1 },
  { name: "Buncis", min: 5.5, max: 6.5, alt: ["sedang", "tinggi"], minTemp: 18, maxTemp: 26, minMoist: 50, maxMoist: 75, nNeed: 0.7, pNeed: 1.1, kNeed: 1.1 },
  { name: "Kubis / Kol", min: 5.8, max: 6.8, alt: ["tinggi", "sedang"], minTemp: 15, maxTemp: 24, minMoist: 55, maxMoist: 80, nNeed: 1.2, pNeed: 1.0, kNeed: 1.1 },
  { name: "Kembang Kol", min: 6.0, max: 7.0, alt: ["sedang", "tinggi"], minTemp: 15, maxTemp: 24, minMoist: 55, maxMoist: 80, nNeed: 1.2, pNeed: 1.1, kNeed: 1.1 },
  { name: "Brokoli", min: 6.0, max: 7.0, alt: ["tinggi"], minTemp: 15, maxTemp: 22, minMoist: 55, maxMoist: 80, nNeed: 1.2, pNeed: 1.1, kNeed: 1.1 },
  { name: "Sawi / Pakcoy", min: 6.0, max: 7.0, alt: ["rendah", "sedang", "tinggi"], minTemp: 18, maxTemp: 29, minMoist: 55, maxMoist: 80, nNeed: 1.3, pNeed: 0.9, kNeed: 1.0 },
  { name: "Caisim", min: 6.0, max: 7.0, alt: ["rendah", "sedang", "tinggi"], minTemp: 18, maxTemp: 30, minMoist: 55, maxMoist: 80, nNeed: 1.3, pNeed: 0.9, kNeed: 1.0 },
  { name: "Kailan", min: 6.0, max: 7.0, alt: ["sedang", "tinggi"], minTemp: 16, maxTemp: 26, minMoist: 55, maxMoist: 80, nNeed: 1.3, pNeed: 0.9, kNeed: 1.0 },
  { name: "Kale", min: 6.0, max: 7.2, alt: ["sedang", "tinggi"], minTemp: 15, maxTemp: 25, minMoist: 55, maxMoist: 75, nNeed: 1.3, pNeed: 0.9, kNeed: 1.1 },
  { name: "Kangkung", min: 5.5, max: 7.0, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 60, maxMoist: 85, nNeed: 1.3, pNeed: 0.8, kNeed: 0.9 },
  { name: "Bayam", min: 6.0, max: 7.0, alt: ["rendah", "sedang"], minTemp: 20, maxTemp: 30, minMoist: 50, maxMoist: 75, nNeed: 1.3, pNeed: 0.9, kNeed: 1.0 },
  { name: "Katuk", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 80, nNeed: 1.2, pNeed: 0.9, kNeed: 1.0 },
  { name: "Kelor", min: 5.5, max: 7.5, alt: ["rendah", "sedang"], minTemp: 24, maxTemp: 35, minMoist: 35, maxMoist: 65, nNeed: 1.1, pNeed: 0.9, kNeed: 1.0 },
  { name: "Selada", min: 6.0, max: 6.8, alt: ["sedang", "tinggi"], minTemp: 15, maxTemp: 24, minMoist: 55, maxMoist: 80, nNeed: 1.2, pNeed: 0.9, kNeed: 1.0 },
  { name: "Seledri", min: 5.8, max: 6.8, alt: ["sedang", "tinggi"], minTemp: 15, maxTemp: 24, minMoist: 60, maxMoist: 80, nNeed: 1.2, pNeed: 1.0, kNeed: 1.1 },
  { name: "Kemangi", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 50, maxMoist: 75, nNeed: 1.2, pNeed: 0.9, kNeed: 1.0 },
  { name: "Terong", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 31, minMoist: 50, maxMoist: 75, nNeed: 1.1, pNeed: 1.1, kNeed: 1.2 },
  { name: "Timun", min: 5.8, max: 7.0, alt: ["rendah", "sedang"], minTemp: 21, maxTemp: 30, minMoist: 55, maxMoist: 80, nNeed: 1.0, pNeed: 1.1, kNeed: 1.2 },
  { name: "Pare", min: 5.8, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 50, maxMoist: 75, nNeed: 1.0, pNeed: 1.1, kNeed: 1.2 },
  { name: "Oyong", min: 5.8, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 50, maxMoist: 75, nNeed: 1.0, pNeed: 1.1, kNeed: 1.2 },
  { name: "Labu", min: 5.8, max: 6.8, alt: ["rendah", "sedang"], minTemp: 20, maxTemp: 30, minMoist: 45, maxMoist: 70, nNeed: 1.0, pNeed: 1.1, kNeed: 1.2 },
  { name: "Jahe", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 30, minMoist: 55, maxMoist: 75, nNeed: 0.9, pNeed: 1.0, kNeed: 1.3 },
  { name: "Kunyit", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 75, nNeed: 0.9, pNeed: 1.0, kNeed: 1.3 },
  { name: "Lengkuas", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 75, nNeed: 0.9, pNeed: 1.0, kNeed: 1.3 },
  { name: "Kencur", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 75, nNeed: 0.9, pNeed: 1.0, kNeed: 1.3 },
  { name: "Temulawak", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 31, minMoist: 55, maxMoist: 75, nNeed: 0.9, pNeed: 1.0, kNeed: 1.3 },
  { name: "Serai", min: 5.5, max: 7.0, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 34, minMoist: 45, maxMoist: 70, nNeed: 1.1, pNeed: 0.9, kNeed: 1.1 },
  // Buah-buahan
  { name: "Semangka", min: 6.0, max: 6.8, alt: ["rendah"], minTemp: 24, maxTemp: 34, minMoist: 40, maxMoist: 65, nNeed: 1.0, pNeed: 1.1, kNeed: 1.3 },
  { name: "Melon", min: 6.0, max: 7.0, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 32, minMoist: 45, maxMoist: 65, nNeed: 1.0, pNeed: 1.1, kNeed: 1.3 },
  { name: "Blewah", min: 6.0, max: 7.0, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 34, minMoist: 45, maxMoist: 65, nNeed: 1.0, pNeed: 1.1, kNeed: 1.3 },
  { name: "Pepaya", min: 6.0, max: 6.8, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 32, minMoist: 50, maxMoist: 75, nNeed: 1.1, pNeed: 1.0, kNeed: 1.2 },
  { name: "Pisang", min: 5.5, max: 7.0, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 80, nNeed: 1.0, pNeed: 0.9, kNeed: 1.4 },
  { name: "Jeruk", min: 5.5, max: 6.5, alt: ["rendah", "sedang", "tinggi"], minTemp: 20, maxTemp: 30, minMoist: 50, maxMoist: 75, nNeed: 1.1, pNeed: 1.0, kNeed: 1.2 },
  { name: "Lemon", min: 5.5, max: 6.8, alt: ["sedang", "tinggi"], minTemp: 18, maxTemp: 28, minMoist: 50, maxMoist: 75, nNeed: 1.1, pNeed: 1.0, kNeed: 1.2 },
  { name: "Limau", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 50, maxMoist: 75, nNeed: 1.1, pNeed: 1.0, kNeed: 1.2 },
  { name: "Jeruk Nipis", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 50, maxMoist: 75, nNeed: 1.1, pNeed: 1.0, kNeed: 1.2 },
  { name: "Stroberi", min: 5.5, max: 6.5, alt: ["tinggi"], minTemp: 14, maxTemp: 22, minMoist: 55, maxMoist: 75, nNeed: 0.9, pNeed: 1.1, kNeed: 1.2 },
  { name: "Mangga", min: 5.5, max: 7.0, alt: ["rendah"], minTemp: 24, maxTemp: 34, minMoist: 40, maxMoist: 65, nNeed: 0.9, pNeed: 1.0, kNeed: 1.2 },
  { name: "Rambutan", min: 5.0, max: 6.5, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 33, minMoist: 55, maxMoist: 80, nNeed: 1.0, pNeed: 1.0, kNeed: 1.3 },
  { name: "Jambu", min: 5.5, max: 7.0, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 33, minMoist: 50, maxMoist: 75, nNeed: 1.0, pNeed: 1.0, kNeed: 1.2 },
  { name: "Kelengkeng", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 50, maxMoist: 75, nNeed: 1.0, pNeed: 1.0, kNeed: 1.3 },
  { name: "Sawo", min: 5.5, max: 7.5, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 34, minMoist: 45, maxMoist: 70, nNeed: 0.9, pNeed: 1.0, kNeed: 1.2 },
  { name: "Alpukat", min: 5.5, max: 6.5, alt: ["sedang", "tinggi"], minTemp: 18, maxTemp: 27, minMoist: 50, maxMoist: 75, nNeed: 1.0, pNeed: 1.0, kNeed: 1.2 },
  { name: "Durian", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 75, nNeed: 1.0, pNeed: 1.0, kNeed: 1.3 },
  { name: "Nangka", min: 5.5, max: 7.0, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 33, minMoist: 50, maxMoist: 75, nNeed: 1.0, pNeed: 1.0, kNeed: 1.3 },
  { name: "Sirsak", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 55, maxMoist: 75, nNeed: 1.0, pNeed: 1.0, kNeed: 1.2 },
  { name: "Salak", min: 5.0, max: 6.5, alt: ["rendah", "sedang"], minTemp: 21, maxTemp: 30, minMoist: 60, maxMoist: 80, nNeed: 1.0, pNeed: 1.0, kNeed: 1.3 },
  { name: "Nanas", min: 4.5, max: 5.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 40, maxMoist: 65, nNeed: 1.0, pNeed: 0.8, kNeed: 1.3 },
  { name: "Buah Naga", min: 5.5, max: 7.0, alt: ["rendah", "sedang"], minTemp: 24, maxTemp: 35, minMoist: 35, maxMoist: 65, nNeed: 0.9, pNeed: 1.1, kNeed: 1.3 },
  // Perkebunan & Kehutanan
  { name: "Kopi", min: 5.0, max: 6.5, alt: ["sedang", "tinggi"], minTemp: 17, maxTemp: 25, minMoist: 55, maxMoist: 75, nNeed: 1.0, pNeed: 0.9, kNeed: 1.2 },
  { name: "Kakao", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 30, minMoist: 60, maxMoist: 80, nNeed: 1.0, pNeed: 0.9, kNeed: 1.2 },
  { name: "Teh", min: 4.5, max: 5.8, alt: ["tinggi"], minTemp: 14, maxTemp: 23, minMoist: 60, maxMoist: 85, nNeed: 1.2, pNeed: 0.9, kNeed: 1.0 },
  { name: "Tebu", min: 6.0, max: 7.5, alt: ["rendah"], minTemp: 24, maxTemp: 34, minMoist: 50, maxMoist: 75, nNeed: 1.2, pNeed: 1.0, kNeed: 1.2 },
  { name: "Kelapa Sawit", min: 4.5, max: 6.0, alt: ["rendah"], minTemp: 24, maxTemp: 32, minMoist: 55, maxMoist: 80, nNeed: 1.1, pNeed: 1.0, kNeed: 1.4 },
  { name: "Kelapa", min: 5.5, max: 7.5, alt: ["rendah"], minTemp: 24, maxTemp: 34, minMoist: 50, maxMoist: 75, nNeed: 1.0, pNeed: 0.9, kNeed: 1.4 },
  { name: "Aren", min: 5.0, max: 6.5, alt: ["rendah", "sedang", "tinggi"], minTemp: 20, maxTemp: 30, minMoist: 60, maxMoist: 80, nNeed: 1.0, pNeed: 0.9, kNeed: 1.3 },
  { name: "Pinang", min: 5.0, max: 6.5, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 33, minMoist: 60, maxMoist: 80, nNeed: 1.0, pNeed: 0.9, kNeed: 1.3 },
  { name: "Karet", min: 4.5, max: 6.0, alt: ["rendah", "sedang"], minTemp: 24, maxTemp: 32, minMoist: 55, maxMoist: 80, nNeed: 1.1, pNeed: 1.0, kNeed: 1.2 },
  { name: "Cengkeh", min: 5.5, max: 6.5, alt: ["sedang", "tinggi"], minTemp: 20, maxTemp: 28, minMoist: 60, maxMoist: 80, nNeed: 1.0, pNeed: 1.0, kNeed: 1.2 },
  { name: "Lada", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 32, minMoist: 60, maxMoist: 80, nNeed: 1.0, pNeed: 1.0, kNeed: 1.3 },
  { name: "Pala", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 31, minMoist: 60, maxMoist: 80, nNeed: 1.0, pNeed: 1.0, kNeed: 1.2 },
  { name: "Vanili", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 30, minMoist: 60, maxMoist: 80, nNeed: 0.9, pNeed: 1.1, kNeed: 1.2 },
  { name: "Kayu Manis", min: 5.0, max: 6.5, alt: ["sedang", "tinggi"], minTemp: 18, maxTemp: 27, minMoist: 60, maxMoist: 80, nNeed: 1.0, pNeed: 0.9, kNeed: 1.1 },
  { name: "Tembakau", min: 5.5, max: 6.5, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 30, minMoist: 45, maxMoist: 65, nNeed: 1.0, pNeed: 1.0, kNeed: 1.3 },
  { name: "Nilam", min: 5.5, max: 6.8, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 31, minMoist: 60, maxMoist: 80, nNeed: 1.2, pNeed: 0.9, kNeed: 1.1 },
  { name: "Jati", min: 6.0, max: 7.5, alt: ["rendah", "sedang"], minTemp: 23, maxTemp: 34, minMoist: 40, maxMoist: 65, nNeed: 1.0, pNeed: 0.9, kNeed: 1.0 },
  { name: "Sengon", min: 5.5, max: 7.0, alt: ["rendah", "sedang"], minTemp: 22, maxTemp: 33, minMoist: 50, maxMoist: 75, nNeed: 0.9, pNeed: 1.0, kNeed: 1.0 }
];

window.findCropProfile = function(cropName) {
  const s = String(cropName || "").trim().toLowerCase();
  if (!s) return null;
  return window.CROPS_DATA.find(c => c.name.toLowerCase() === s)
    || window.CROPS_DATA.find(c => s.includes(c.name.toLowerCase()) || c.name.toLowerCase().includes(s))
    || null;
};

function medianArray(arr) {
  if (!arr || !arr.length) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

window.stabilizeSensorReadings = function(history, isLabMode, labCal) {
  if (!history || !history.length) return {};
  const latest = { ...history[history.length - 1] };
  const phs = history.map(x => Number(x.ph)).filter(Number.isFinite);
  const moists = history.map(x => Number(x.kelembapan ?? x.moisture)).filter(Number.isFinite);
  const temps = history.map(x => Number(x.suhu ?? x.temperature)).filter(Number.isFinite);
  const ecs = history.map(x => Number(x.ec)).filter(Number.isFinite);

  let ph = phs.length ? medianArray(phs) : Number(latest.ph);
  if (Number.isFinite(ph) && isLabMode && labCal) {
    const fwOffset = Number(latest.kalibrasi_offset || 0);
    const appOffset = Number(labCal.buffer) - Number(labCal.measured);
    if (Math.abs(fwOffset) < 0.01 && Number.isFinite(appOffset) && Math.abs(appOffset) >= 0.05 && Math.abs(appOffset) <= 2.0) {
      ph = Math.max(0, Math.min(14, ph + appOffset));
    }
  }
  const roundedPh = Number.isFinite(ph) ? Math.round(ph * 100) / 100 : latest.ph;
  const moist = moists.length ? Math.round(medianArray(moists) * 10) / 10 : Number(latest.kelembapan ?? latest.moisture ?? 0);
  const temp = temps.length ? Math.round(medianArray(temps) * 10) / 10 : Number(latest.suhu ?? latest.temperature ?? 0);
  const ec = ecs.length ? Math.round(medianArray(ecs)) : latest.ec;

  let status = latest.status;
  if (Number.isFinite(roundedPh) && Number.isFinite(Number(latest.ph)) && Math.abs(roundedPh - Number(latest.ph)) >= 0.15) {
    status = roundedPh < 6.5 ? "Asam" : roundedPh <= 7.5 ? "Netral" : "Basa";
  }

  return {
    ...latest,
    ph: roundedPh,
    kelembapan: moist,
    moisture: moist,
    suhu: temp,
    ec,
    status
  };
};

function isNutrientLow(label, numVal, threshold) {
  const n = Number(numVal);
  if (Number.isFinite(n) && n > 0) return n < threshold;
  const s = String(label || "").toLowerCase();
  return s.includes("rendah") || s.includes("kurang");
}

window.evaluateSensorReliability = function(data) {
  const warnings = [];
  const ph = Number(data?.ph);
  const moist = Number(data?.kelembapan ?? data?.moisture ?? 0);
  const ec = Number(data?.ec);
  if (Number.isFinite(ph) && (ph < 3.5 || ph > 9.5)) {
    warnings.push(`Anomali pH (${ph.toFixed(2)}) di luar rentang tanah alami (3.5–9.5). Bersihkan probe, basahi titik ukur, dan pastikan menancap penuh sebelum koreksi kapur/asam.`);
  }
  if (data && data.ph !== undefined && moist < 15) {
    warnings.push(`Tanah terlalu kering (${Math.round(moist)}%): probe pH sulit membaca akurat. Siram air bersih secukupnya lalu ukur ulang.`);
  }
  if (Number.isFinite(ec) && ec > 450) {
    warnings.push(`EC/Salinitas tinggi (${ec} µS): tunda pemupukan kimia pekat dan siram bilas air bersih terlebih dahulu.`);
  }
  return { isReliable: warnings.length === 0, warnings };
};

window.formatAreaM2 = function(areaM2) {
  const n = Math.round(Number(areaM2) * 10) / 10;
  return n % 1 === 0 ? String(Math.round(n)) : n.toFixed(1);
};

window.formatAreaWithTumbak = function(areaM2) {
  const m2Text = window.formatAreaM2(areaM2);
  const tumbak = Math.round((Number(areaM2) / 14) * 10) / 10;
  const tumbakText = tumbak % 1 === 0 ? String(Math.round(tumbak)) : tumbak.toFixed(1);
  return `${m2Text} m² (±${tumbakText} tumbak)`;
};

window.formatKgOrGram = function(kg) {
  const safeKg = Math.max(0.01, Number(kg) || 0.01);
  return safeKg < 1.0 ? `${Math.round(safeKg * 1000)} gram` : `${safeKg.toFixed(1)} kg`;
};

window.formatHouseholdMeasure = function(kg) {
  const grams = Math.max(10, (Number(kg) || 0.01) * 1000);
  if (grams < 100) {
    const sdm = Math.max(1, Math.round(grams / 15));
    return `≈ ${sdm} sendok makan`;
  }
  if (grams <= 2500) {
    const genggam = Math.max(1, Math.round(grams / 45));
    return `≈ ${genggam} genggam`;
  }
  if (grams < 5000) {
    const kgText = (grams / 1000).toFixed(1).replace(/\.0$/, "");
    return `≈ ${kgText} takaran 1 kg`;
  }
  if (grams < 50000) {
    const ember = (grams / 5000).toFixed(1).replace(/\.0$/, "");
    return `≈ ${ember} ember (5 kg)`;
  }
  const karung = (grams / 50000).toFixed(1).replace(/\.0$/, "");
  return `≈ ${karung} karung (50 kg)`;
};

function buildFertilizerPortion(totalKg, areaM2, soilType, phase, canKocor, isSoilAmendment, extraLine = "") {
  const areaLabel = window.formatAreaM2(areaM2);
  const totalText = window.formatKgOrGram(totalKg);
  const totalMeasure = window.formatHouseholdMeasure(totalKg);
  const portionBadge = `Total ${areaLabel} m²: ± ${totalText} (${totalMeasure})`;
  const splits = isSoilAmendment ? 1 : (soilType === "pasir" ? 3 : (phase === "pratanam" ? 1 : 2));

  const lines = [`• Total lahan ${areaLabel} m²: ± ${totalText} (${totalMeasure})`];
  if (isSoilAmendment) {
    lines.push("• Sekali tebar merata saat olah tanah.");
  } else if (splits === 1) {
    lines.push(`• Sekali aplikasi (pupuk dasar): ± ${totalText} (${totalMeasure}) ditabur merata.`);
  } else {
    const perAppKg = totalKg / splits;
    const perAppText = window.formatKgOrGram(perAppKg);
    const perAppMeasure = window.formatHouseholdMeasure(perAppKg);
    const interval = splits === 3 ? "tiap 10–14 hari" : "jarak 14 hari";
    lines.push(`• Bagi ${splits}× aplikasi (${interval}): ± ${perAppText} (${perAppMeasure}) / sekali pakai`);
  }

  if (canKocor && !isSoilAmendment) {
    const perAppGrams = (totalKg / splits) * 1000;
    const kocorWaterL = Math.max(10, Math.round((perAppGrams / 75) * 10));
    const kocorEmber = Math.max(1, Math.round(kocorWaterL / 10));
    lines.push(`• Jika dikocor: campur 5 sdm (75 g) per 1 ember 10 L air — butuh ± ${kocorEmber} ember tiap aplikasi`);
  }
  if (extraLine) lines.push(`• ${extraLine}`);

  return { portionBadge, portionBreakdown: lines.join("\n") };
}

function getSoilFactor(soilType) {
  const factors = { pasir: 0.7, lempung: 1.0, liat: 1.3, gambut: 1.6 };
  return factors[soilType] || 1.0;
}

function getPhaseFactors(phase) {
  if (phase === "pratanam") return { n: 0.6, p: 1.3, k: 0.8 };
  if (phase === "vegetatif") return { n: 1.2, p: 1.0, k: 0.9 };
  return { n: 0.7, p: 1.1, k: 1.3 };
}

window.getCropMatches = function(phOrData, altitude = "rendah") {
  const isObj = typeof phOrData === "object" && phOrData !== null;
  const ph = isObj ? Number(phOrData.ph ?? 6.5) : Number(phOrData ?? 6.5);
  const temp = isObj ? Number(phOrData.suhu ?? phOrData.temperature ?? 25) : 25;
  const moist = isObj ? Number(phOrData.kelembapan ?? phOrData.moisture ?? 60) : 60;
  const nLow = isObj ? isNutrientLow(phOrData.n, phOrData.nitrogen, 40) : false;
  const pLow = isObj ? isNutrientLow(phOrData.p, phOrData.fosfor, 30) : false;
  const kLow = isObj ? isNutrientLow(phOrData.k, phOrData.kalium, 40) : false;

  return window.CROPS_DATA.map(c => {
    const phDiff = ph < c.min ? c.min - ph : ph > c.max ? ph - c.max : 0;
    let score = 98 - phDiff * 20;
    if (temp > 0) {
      const tDiff = temp < c.minTemp ? c.minTemp - temp : temp > c.maxTemp ? temp - c.maxTemp : 0;
      score -= tDiff * 2.5;
    }
    if (moist > 0) {
      const mDiff = moist < c.minMoist ? c.minMoist - moist : moist > c.maxMoist ? moist - c.maxMoist : 0;
      score -= mDiff * 0.6;
    }
    if (c.alt && !c.alt.includes(altitude)) score -= 24;
    if (nLow && c.nNeed >= 1.2) score -= 5;
    if (pLow && c.pNeed >= 1.2) score -= 4;
    if (kLow && c.kNeed >= 1.2) score -= 4;

    const pct = Math.max(20, Math.min(98, Math.round(score)));
    let reason = (phDiff === 0 && c.alt.includes(altitude))
      ? "pH & ketinggian cocok"
      : (phDiff > 0 ? `Target pH ${c.min.toFixed(1)}–${c.max.toFixed(1)}` : `Cocok dataran ${c.alt.join("/")}`);
    if (temp > 0 && (temp < c.minTemp || temp > c.maxTemp)) {
      reason += ` • suhu ideal ${c.minTemp}–${c.maxTemp}°C`;
    }
    return { ...c, pct, reason };
  }).sort((a, b) => b.pct - a.pct).slice(0, 3);
};

window.buildRecommendedProducts = function(data, settings = {}) {
  if (!data || data.ph === undefined || data.ph === null) return [];
  const ph = Number(data.ph);
  const moist = Number(data.kelembapan ?? data.moisture ?? 60);
  const ec = Number(data.ec);
  const areaVal = Math.max(1, Number(settings.areaVal) || 100);
  const unitVal = settings.unitVal || "m2";
  const areaM2 = unitVal === "tumbak" ? areaVal * 14 : areaVal;
  const areaLabel = window.formatAreaM2(areaM2);
  const soilType = settings.soilType || "lempung";
  const phase = settings.phase || "vegetatif";
  const soilFactor = getSoilFactor(soilType);
  const pf = getPhaseFactors(phase);
  const profile = window.findCropProfile(settings.targetCrop);
  const targetMinPh = profile ? profile.min : 6.0;
  const targetMaxPh = profile ? profile.max : 7.2;
  const nMult = profile ? profile.nNeed : 1.0;
  const pMult = profile ? profile.pNeed : 1.0;
  const kMult = profile ? profile.kNeed : 1.0;

  let waterGuard = "";
  if (Number.isFinite(ec) && ec > 450) waterGuard = ` Perhatian: EC tinggi (${ec} µS), bilas lahan dulu sebelum aplikasi.`;
  else if (moist > 0 && moist < 35) waterGuard = ` Perhatian: tanah kering (${Math.round(moist)}%), siram dulu sebelum memupuk.`;
  else if (moist > 85) waterGuard = ` Perhatian: tanah jenuh (${Math.round(moist)}%), perbaiki drainase dulu.`;
  const sandNote = soilType === "pasir" ? " Tanah berpasir: bagi menjadi 2–3 kali aplikasi susulan." : "";

  const prods = [];
  if (ph < targetMinPh) {
    const kgDol = Math.max(0.05, targetMinPh - ph) * 0.2 * soilFactor * areaM2;
    const portion = buildFertilizerPortion(kgDol, areaM2, soilType, phase, false, true);
    prods.push({
      name: "Kapur Pertanian / Dolomit (Petrokimia Gresik)",
      tag: "Naikkan pH",
      desc: `Kandungan CaMg(CO₃)₂ resmi untuk menetralkan tanah masam sesuai target ${profile ? profile.name : "lahan"}.`,
      produsen: "PT Petrokimia Gresik",
      komposisi: "CaO ≥ 30%, MgO ≥ 18% (Kalsium & Magnesium Karbonat)",
      manfaat: `Menaikkan pH tanah masam ke rentang ${targetMinPh}–${targetMaxPh}, memperbaiki struktur tanah, dan menambah Ca + Mg.`,
      dosis: `Takaran lahan Anda (${areaLabel} m², ${soilType}): ± ${window.formatKgOrGram(kgDol)} (${portion.portionBadge}).`,
      catatan: "Diamkan 7–14 hari setelah tebar; jangan dicampur langsung bersamaan dengan pupuk Urea, ZA, atau SP-36.",
      ...portion
    });
  } else if (ph > targetMaxPh + 0.3) {
    const kgOrg = (ph > 8.0 ? 0.12 : 0.08) * areaM2;
    const kgSulfur = 0.02 * areaM2;
    const sulfurExtra = ph > 7.8
      ? `Tambahkan belerang pertanian ± ${window.formatKgOrGram(kgSulfur)} (${window.formatHouseholdMeasure(kgSulfur)}) untuk mempercepat penurunan pH`
      : "";
    const portion = buildFertilizerPortion(kgOrg, areaM2, soilType, phase, false, true, sulfurExtra);
    const sulfurText = ph > 7.8 ? ` Kombinasikan dengan belerang pertanian ± ${window.formatKgOrGram(kgSulfur)} untuk mempercepat penurunan pH.` : "";
    prods.push({
      name: "Pupuk Organik Petroganik (Petrokimia Gresik)",
      tag: "Seimbangkan pH Basa",
      desc: "Memperbaiki struktur tanah dan membantu menurunkan pH basa.",
      produsen: "PT Petrokimia Gresik",
      komposisi: "C-Organik ≥ 15%, C/N Ratio 15–25, Kadar Air 8–20%",
      manfaat: "Menggemburkan tanah keras/basa, meningkatkan daya serap air, dan menyuburkan mikroba tanah.",
      dosis: `Takaran lahan Anda (${areaLabel} m²): ± ${window.formatKgOrGram(kgOrg)} (50–120 g/m²).${sulfurText}`,
      catatan: "Aman untuk semua jenis tanaman pangan, hortikultura, dan perkebunan.",
      ...portion
    });
  }

  const nLow = isNutrientLow(data.n, data.nitrogen, 40);
  const pLow = isNutrientLow(data.p, data.fosfor, 30);
  const kLow = isNutrientLow(data.k, data.kalium, 40);

  if (nLow && pLow && kLow) {
    const kgPhonska = 0.025 * areaM2 * ((pf.n + pf.p + pf.k) / 3) * ((nMult + pMult + kMult) / 3);
    const portion = buildFertilizerPortion(kgPhonska, areaM2, soilType, phase, true, false);
    prods.push({
      name: "NPK Phonska 15-15-15 (Petrokimia Gresik)",
      tag: "Majemuk Lengkap",
      desc: "Pupuk majemuk seimbang untuk kebutuhan N, P, dan K bersamaan.",
      produsen: "PT Petrokimia Gresik",
      komposisi: "Nitrogen (N) 15%, Fosfat (P₂O₅) 15%, Kalium (K₂O) 15%, Sulfur (S) 10%",
      manfaat: "Memacu pertumbuhan vegetatif, memperkuat akar, dan meningkatkan kualitas hasil panen.",
      dosis: `Takaran lahan Anda (${areaLabel} m², fase ${phase}): ± ${window.formatKgOrGram(kgPhonska)} ditabur di sekitar perakaran.`,
      catatan: ("Hindari pemupukan saat hujan deras." + sandNote + waterGuard).trim(),
      ...portion
    });
  } else {
    if (nLow) {
      if (ph > 7.5) {
        const kgZa = 0.025 * areaM2 * pf.n * nMult;
        const portion = buildFertilizerPortion(kgZa, areaM2, soilType, phase, true, false);
        prods.push({
          name: "Pupuk ZA 21% N (Petrokimia Gresik)",
          tag: "Pupuk Tunggal N (pH Basa)",
          desc: "Sumber Nitrogen yang sekaligus membantu menurunkan pH tanah basa tanpa menguap seperti Urea.",
          produsen: "PT Petrokimia Gresik",
          komposisi: "Nitrogen (N) 21%, Sulfur (S) 24%",
          manfaat: "Menyuplai Nitrogen & Sulfur sekaligus menetralkan tanah basa agar akar lebih mudah menyerap hara.",
          dosis: `Takaran lahan Anda (${areaLabel} m², fase ${phase}): ± ${window.formatKgOrGram(kgZa)} diberikan bertahap.`,
          catatan: ("Lebih efektif dibanding Urea pada pH > 7.5 karena tidak mudah menguap menjadi amonia." + sandNote + waterGuard).trim(),
          ...portion
        });
      } else {
        const kgUrea = 0.015 * areaM2 * pf.n * nMult;
        const portion = buildFertilizerPortion(kgUrea, areaM2, soilType, phase, true, false);
        prods.push({
          name: "Pupuk Urea 46% N (Pupuk Indonesia / Pusri / Kaltim)",
          tag: "Pupuk Tunggal N",
          desc: "Mengatasi kekurangan Nitrogen tanpa membuang P & K.",
          produsen: "Pupuk Indonesia Grup (Pusri / Pupuk Kaltim / Petrokimia)",
          komposisi: "Nitrogen (N) minimal 46%, Biuret maksimal 1%",
          manfaat: "Membuat daun lebih hijau segar, mempercepat pertumbuhan batang dan anakan.",
          dosis: `Takaran lahan Anda (${areaLabel} m², fase ${phase}): ± ${window.formatKgOrGram(kgUrea)} diberikan bertahap.`,
          catatan: ("Tutup tipis dengan tanah setelah ditabur agar Nitrogen tidak menguap." + sandNote + waterGuard).trim(),
          ...portion
        });
      }
    }
    if (pLow) {
      const kgSp36 = 0.012 * areaM2 * pf.p * pMult;
      const portion = buildFertilizerPortion(kgSp36, areaM2, soilType, phase, false, false);
      prods.push({
        name: "Pupuk SP-36 (Petrokimia Gresik)",
        tag: "Pupuk Tunggal P",
        desc: "36% Fosfat untuk memperkuat perakaran dan pembungaan.",
        produsen: "PT Petrokimia Gresik",
        komposisi: "Fosfat (P₂O₅) 36%, Sulfur (S) 5%",
        manfaat: "Merangsang pertumbuhan akar kuat, mempercepat pembungaan, dan pemasakan buah/bulir.",
        dosis: `Takaran lahan Anda (${areaLabel} m², fase ${phase}): ± ${window.formatKgOrGram(kgSp36)} sebagai pupuk dasar.`,
        catatan: ("Berikan terpisah 7–14 hari dari dolomit karena Fosfat mudah terikat kalsium." + waterGuard).trim(),
        ...portion
      });
    }
    if (kLow) {
      const kgKcl = 0.012 * areaM2 * pf.k * kMult;
      const portion = buildFertilizerPortion(kgKcl, areaM2, soilType, phase, true, false);
      prods.push({
        name: "Meroke MOP / KCl 60% (Meroke Tetap Jaya)",
        tag: "Pupuk Tunggal K",
        desc: "60% Kalium untuk kualitas buah dan ketahanan tanaman.",
        produsen: "PT Meroke Tetap Jaya",
        komposisi: "Kalium Oksida (K₂O) 60%",
        manfaat: "Memperkuat batang agar tidak mudah rebah, meningkatkan bobot & rasa buah, serta tahan kekeringan.",
        dosis: `Takaran lahan Anda (${areaLabel} m², fase ${phase}): ± ${window.formatKgOrGram(kgKcl)} di sekitar perakaran.`,
        catatan: ("Simpan dalam kemasan tertutup rapat karena mudah menyerap lembap." + sandNote + waterGuard).trim(),
        ...portion
      });
    }
  }

  if (!prods.length) {
    const kgMutiara = 0.020 * areaM2 * ((pf.n + pf.p + pf.k) / 3);
    const portion = buildFertilizerPortion(kgMutiara, areaM2, soilType, phase, true, false);
    prods.push({
      name: "NPK Mutiara 16-16-16 (Meroke Tetap Jaya)",
      tag: "Perawatan Rutin",
      desc: "Pupuk majemuk larut air cepat untuk menjaga kesuburan lahan.",
      produsen: "PT Meroke Tetap Jaya",
      komposisi: "Nitrogen (N) 16%, Fosfat (P₂O₅) 16%, Kalium (K₂O) 16%",
      manfaat: "Menjaga keseimbangan hara dari fase awal hingga panen dengan pelepasan nutrisi cepat.",
      dosis: `Takaran lahan Anda (${areaLabel} m², fase ${phase}): ± ${window.formatKgOrGram(kgMutiara)}, ditabur atau dikocor.`,
      catatan: ("Cocok untuk pemupukan susulan berkala." + sandNote + waterGuard).trim(),
      ...portion
    });
  }

  return prods;
};

window.buildActionPlan = function(phOrData, areaVal, unitVal, soilType, phase, altitude = "rendah", targetCrop = "") {
  const isObj = typeof phOrData === "object" && phOrData !== null;
  const data = isObj ? phOrData : { ph: phOrData, kelembapan: 60, suhu: 25 };
  const ph = Number(data.ph ?? 6.5);
  const moist = Number(data.kelembapan ?? data.moisture ?? 60);
  const safeArea = Math.max(1, Number(areaVal) || 100);
  const areaM2 = unitVal === "tumbak" ? safeArea * 14 : safeArea;
  const areaLabel = window.formatAreaM2(areaM2);
  const soilFactor = getSoilFactor(soilType);
  const profile = window.findCropProfile(targetCrop);
  const targetMinPh = profile ? profile.min : 6.0;
  const targetMaxPh = profile ? profile.max : 7.2;
  const cropLabel = profile ? profile.name : (targetCrop || "Lahan Umum");
  const reliability = window.evaluateSensorReliability(data);
  const nLow = isNutrientLow(data.n, data.nitrogen, 40);
  const pLow = isNutrientLow(data.p, data.fosfor, 30);
  const kLow = isNutrientLow(data.k, data.kalium, 40);

  const steps = [];
  if (!reliability.isReliable) {
    steps.push(`<div class="bg-amber-50 p-2.5 rounded-xl border border-amber-200"><b>Validasi Pembacaan Sensor:</b> ${reliability.warnings.join(" ")}</div>`);
  }

  if (moist > 0 && moist < 35) {
    steps.push(`<div class="bg-sky-50 p-2.5 rounded-xl border border-sky-200"><b>Prioritas 1: Pengairan:</b> Tanah kering (${Math.round(moist)}%). Siram terlebih dahulu sebelum memupuk agar hara larut dan tidak membakar akar.</div>`);
  } else if (moist > 85) {
    steps.push(`<div class="bg-sky-50 p-2.5 rounded-xl border border-sky-200"><b>Prioritas 1: Drainase:</b> Tanah jenuh air (${Math.round(moist)}%). Perbaiki saluran pembuangan dulu sebelum menabur pupuk agar tidak hanyut.</div>`);
  }

  if (ph < targetMinPh) {
    const kgDol = Math.max(0.05, targetMinPh - ph) * 0.2 * soilFactor * areaM2;
    steps.push(`<div class="bg-rose-50 p-2.5 rounded-xl border border-rose-200"><b>Kapur Dolomit (${cropLabel}):</b> pH ${ph.toFixed(1)} di bawah target ${targetMinPh.toFixed(1)}–${targetMaxPh.toFixed(1)}. Taburkan ± <b>${window.formatKgOrGram(kgDol)} dolomit</b> untuk ${areaLabel} m² (${soilType}), diamkan 7–14 hari sebelum Urea/ZA &amp; SP-36.</div>`);
  } else if (ph > targetMaxPh + 0.3) {
    const kgOrg = (ph > 8.0 ? 0.12 : 0.08) * areaM2;
    const sulfurNote = ph > 7.8 ? ` + ± <b>${window.formatKgOrGram(0.02 * areaM2)} belerang pertanian</b> untuk mempercepat penurunan pH basa.` : ".";
    steps.push(`<div class="bg-sky-50 p-2.5 rounded-xl border border-sky-200"><b>Penurun pH Basa (${cropLabel}):</b> pH ${ph.toFixed(1)} melebihi target ${targetMinPh.toFixed(1)}–${targetMaxPh.toFixed(1)}. Tambahkan ± <b>${window.formatKgOrGram(kgOrg)} kompos/Petroganik</b> untuk ${areaLabel} m²${sulfurNote}</div>`);
  } else {
    steps.push(`<div class="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200"><b>pH Ideal ${cropLabel} (${ph.toFixed(1)}):</b> Sudah dalam rentang optimal ${targetMinPh.toFixed(1)}–${targetMaxPh.toFixed(1)}. Tidak perlu kapur dolomit maupun belerang.</div>`);
  }

  const pf = getPhaseFactors(phase);
  const nMult = profile ? profile.nNeed : 1.0;
  const pMult = profile ? profile.pNeed : 1.0;
  const kMult = profile ? profile.kNeed : 1.0;
  const splitNote = soilType === "pasir" ? " Bagi 2–3× aplikasi susulan agar tidak cepat tercuci di tanah berpasir." : "";

  let nutrientAdvice = "";
  if (nLow && pLow && kLow) {
    const kgPhonska = 0.025 * areaM2 * ((pf.n + pf.p + pf.k) / 3) * ((nMult + pMult + kMult) / 3);
    nutrientAdvice = `N, P, K semuanya kurang: gunakan <b>NPK Phonska ± ${window.formatKgOrGram(kgPhonska)}</b> untuk ${areaLabel} m².${splitNote}`;
  } else if (nLow || pLow || kLow) {
    const parts = [];
    if (nLow) {
      parts.push(ph > 7.5
        ? `<b>ZA 21% ± ${window.formatKgOrGram(0.025 * areaM2 * pf.n * nMult)}</b> (lebih stabil &amp; membantu turunkan pH basa dibanding Urea)`
        : `<b>Urea ± ${window.formatKgOrGram(0.015 * areaM2 * pf.n * nMult)}</b>`);
    }
    if (pLow) parts.push(`<b>SP-36 ± ${window.formatKgOrGram(0.012 * areaM2 * pf.p * pMult)}</b>`);
    if (kLow) parts.push(`<b>KCl/MOP ± ${window.formatKgOrGram(0.012 * areaM2 * pf.k * kMult)}</b>`);
    nutrientAdvice = `Pupuk tunggal tepat sasaran untuk ${areaLabel} m²: ${parts.join(" + ")}.${splitNote}`;
  } else {
    const kgMutiara = 0.020 * areaM2 * ((pf.n + pf.p + pf.k) / 3);
    nutrientAdvice = `Hara N, P, K cukup: pemeliharaan dengan <b>NPK Mutiara ± ${window.formatKgOrGram(kgMutiara)}</b> untuk ${areaLabel} m².${splitNote}`;
  }

  const phaseTitle = phase === "pratanam" ? "Fase Pra-Tanam" : phase === "vegetatif" ? "Fase Vegetatif" : "Fase Generatif";
  steps.push(`<div class="bg-stone-50 p-2.5 rounded-xl border border-stone-200"><b>${phaseTitle}:</b> ${nutrientAdvice}</div>`);

  if (altitude === "tinggi") {
    steps.push(`<div class="bg-indigo-50 p-2.5 rounded-xl border border-indigo-200"><b>Dataran Tinggi (&gt;800 mdpl):</b> Suhu sejuk memperlambat penyerapan Fosfor &amp; penguraian organik. Gunakan kompos matang, pupuk P lebih awal, dan mulsa plastik/jerami.</div>`);
  } else if (altitude === "sedang") {
    steps.push(`<div class="bg-teal-50 p-2.5 rounded-xl border border-teal-200"><b>Dataran Menengah (400–800 mdpl):</b> Iklim seimbang. Jaga drainase saat musim hujan &amp; berikan pemupukan berimbang NPK.</div>`);
  } else {
    steps.push(`<div class="bg-amber-50 p-2.5 rounded-xl border border-amber-200"><b>Dataran Rendah (0–400 mdpl):</b> Suhu hangat &amp; penguapan tinggi. Berikan pupuk secara bertahap (kocor/tabur) dan tutup tipis tanah agar Nitrogen tidak menguap.</div>`);
  }

  return steps;
};

window.buildAgronomicSummary = function(data, settings = {}) {
  const ph = Number(data?.ph ?? 6.5);
  const moist = Number(data?.kelembapan ?? data?.moisture ?? 60);
  const ec = Number(data?.ec);
  const areaVal = Math.max(1, Number(settings.areaVal) || 100);
  const unitVal = settings.unitVal || "m2";
  const areaM2 = unitVal === "tumbak" ? areaVal * 14 : areaVal;
  const areaLabel = window.formatAreaM2(areaM2);
  const soilType = settings.soilType || "lempung";
  const phase = settings.phase || "vegetatif";
  const soilFactor = getSoilFactor(soilType);
  const profile = window.findCropProfile(settings.targetCrop);
  const targetMinPh = profile ? profile.min : 6.0;
  const targetMaxPh = profile ? profile.max : 7.2;
  const cropLabel = profile ? profile.name : (settings.targetCrop || "Lahan Umum");
  const reliability = window.evaluateSensorReliability(data);

  let waterPriority = `Kelembapan ${Math.round(moist)}% memadai untuk pemupukan`;
  if (Number.isFinite(ec) && ec > 450) waterPriority = `Salinitas tinggi (${ec} µS) — bilas air bersih sebelum memupuk`;
  else if (moist > 0 && moist < 35) waterPriority = `Tanah kering (${Math.round(moist)}%) — siram dulu sebelum aplikasi pupuk`;
  else if (moist > 85) waterPriority = `Tanah jenuh (${Math.round(moist)}%) — perbaiki drainase sebelum pemupukan`;

  let phAction = `pH ${ph.toFixed(1)} ideal untuk ${cropLabel} (${targetMinPh.toFixed(1)}–${targetMaxPh.toFixed(1)})`;
  if (ph < targetMinPh) {
    const kgDol = Math.max(0.05, targetMinPh - ph) * 0.2 * soilFactor * areaM2;
    phAction = `pH ${ph.toFixed(1)} masam (target ${targetMinPh.toFixed(1)}–${targetMaxPh.toFixed(1)}) -> Dolomit ± ${window.formatKgOrGram(kgDol)} untuk ${areaLabel} m²`;
  } else if (ph > targetMaxPh + 0.3) {
    const kgOrg = (ph > 8.0 ? 0.12 : 0.08) * areaM2;
    phAction = `pH ${ph.toFixed(1)} basa (target ${targetMinPh.toFixed(1)}–${targetMaxPh.toFixed(1)}) -> Petroganik ± ${window.formatKgOrGram(kgOrg)}${ph > 7.8 ? ` + Belerang ± ${window.formatKgOrGram(0.02 * areaM2)}` : ""}`;
  }

  const products = window.buildRecommendedProducts(data, settings).map(p => `${p.name} (${p.dosis})`);
  const timing = ph < targetMinPh
    ? "Berikan Dolomit terlebih dahulu, beri jeda 7–14 hari sebelum aplikasi Urea/ZA atau SP-36."
    : soilType === "pasir"
      ? "Tanah berpasir: bagi dosis pupuk susulan menjadi 2–3 kali aplikasi bertahap."
      : `Aplikasikan pupuk bertahap sesuai fase ${phase}.`;

  return {
    targetTanaman: cropLabel,
    rentangPhTarget: `${targetMinPh}–${targetMaxPh}`,
    anomaliSensor: reliability.warnings,
    prioritasAir: waterPriority,
    koreksiPh: phAction,
    rekomendasiPupuk: products,
    jedaAplikasi: timing
  };
};

function formatDoseNumber(v) {
  const rounded = Math.round(v * 10) / 10;
  return (rounded >= 10 || rounded % 1 === 0) ? String(Math.round(rounded)) : rounded.toFixed(1);
}

function formatDoseRange(minVal, maxVal, unit) {
  const a = formatDoseNumber(minVal);
  const b = formatDoseNumber(maxVal);
  return a === b ? `${a} ${unit}` : `${a}–${b} ${unit}`;
}

function formatMeasureCount(minCount, maxCount) {
  const a = formatDoseNumber(Math.max(0.2, minCount));
  const b = formatDoseNumber(Math.max(0.2, maxCount));
  return a === b ? a : `${a}–${b}`;
}

function tankFractionLabel(liters) {
  if (liters === 4) return "¼ tangki 16L";
  if (liters === 8) return "½ tangki 16L";
  if (liters === 12) return "¾ tangki 16L";
  return `${liters}/16 tangki 16L`;
}

window.recommendSprayPlan = function(options, plot, pest, areaM2, phase, logs) {
  const areaLabel = window.formatAreaM2(areaM2);
  const coveragePerTank = phase === "pratanam" ? 450 : phase === "vegetatif" ? 400 : 300;
  const tanks = Math.max(1, Math.ceil(areaM2 / coveragePerTank));
  const plotLogs = (logs || []).filter(l => l.plot === plot && l.pest === pest);
  const lastForPest = plotLogs[0] || null;
  const recentGroups = new Set(plotLogs.slice(0, 2).map(l => l.group));
  const blockedGroups = new Set(plotLogs.filter(l => l.failed).map(l => l.group));
  const chosen = options.find(o => !recentGroups.has(o.group) && !blockedGroups.has(o.group))
    || options.find(o => (!lastForPest || o.group !== lastForPest.group) && !blockedGroups.has(o.group))
    || options.find(o => !blockedGroups.has(o.group))
    || options[0];

  const doseLower = String(chosen.dose || "").toLowerCase();
  let waterLiters = Math.max(2, Math.round((areaM2 / coveragePerTank) * 16));
  let tankGuide = "";
  let totalProductGuide = "";
  let perMixGuide = "";

  const match16L = doseLower.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)\s*(ml|g)\s*\/\s*16l/);
  if (doseLower.includes("perangkap")) {
    const traps = Math.max(1, Math.ceil(areaM2 / 250));
    waterLiters = 0;
    tankGuide = `Pasang ${traps} botol perangkap untuk ${areaLabel} m² (1 perangkap / 250 m²)`;
    totalProductGuide = `Total obat dibutuhkan: ${traps * 2}–${traps * 3} ml untuk ${traps} perangkap`;
    perMixGuide = "Teteskan 2–3 ml (± ¼ tutup botol) pada kapas di dalam tiap perangkap.";
  } else if (doseLower.includes("kg / ha")) {
    waterLiters = 0;
    const minKg = (0.1 * areaM2) / 1000;
    const maxKg = (0.2 * areaM2) / 1000;
    const midMeasure = window.formatHouseholdMeasure((minKg + maxKg) / 2);
    tankGuide = `Aplikasi tabur langsung untuk ${areaLabel} m² (tidak perlu dicampur air)`;
    totalProductGuide = `Total obat dibutuhkan: ${window.formatKgOrGram(minKg)} – ${window.formatKgOrGram(maxKg)} (${midMeasure})`;
    perMixGuide = "Tabur merata di pematang sawah atau pinggir bedengan pada sore hari.";
  } else if (match16L) {
    const dMin = Number(match16L[1]);
    const dMax = Number(match16L[2]);
    const unit = match16L[3];
    const fullTanks = Math.floor(waterLiters / 16);
    const remLiters = waterLiters % 16;

    if (waterLiters < 16) {
      tankGuide = `Air semprot: ${waterLiters} Liter air (${tankFractionLabel(waterLiters)}) untuk ${areaLabel} m²`;
    } else if (remLiters === 0) {
      tankGuide = `Air semprot: ${fullTanks} tangki penuh 16L (Total ${waterLiters} Liter) untuk ${areaLabel} m²`;
    } else {
      tankGuide = `Air semprot: ${fullTanks} tangki penuh (16L) + 1 tangki isi ${remLiters} L (Total ${waterLiters} Liter)`;
    }

    const totalMin = (dMin * waterLiters) / 16;
    const totalMax = (dMax * waterLiters) / 16;
    totalProductGuide = `Total obat dibutuhkan: ${formatDoseRange(totalMin, totalMax, unit)}`;

    const measureUnit = unit === "ml" ? "tutup botol" : "sendok makan";
    if (waterLiters < 16) {
      const mCount = formatMeasureCount(totalMin / 10, totalMax / 10);
      perMixGuide = `Campurkan ${formatDoseRange(totalMin, totalMax, unit)} (≈ ${mCount} ${measureUnit}) ke dalam ${waterLiters} L air.`;
    } else if (remLiters === 0) {
      const mCount = formatMeasureCount(dMin / 10, dMax / 10);
      perMixGuide = `Tiap tangki penuh 16L: campurkan ${formatDoseRange(dMin, dMax, unit)} (≈ ${mCount} ${measureUnit}).`;
    } else {
      const mCount = formatMeasureCount(dMin / 10, dMax / 10);
      const remMin = (dMin * remLiters) / 16;
      const remMax = (dMax * remLiters) / 16;
      perMixGuide = `Tiap tangki 16L: ${formatDoseRange(dMin, dMax, unit)} (≈ ${mCount} ${measureUnit}). Tangki terakhir (${remLiters} L): ${formatDoseRange(remMin, remMax, unit)}.`;
    }
  } else {
    tankGuide = `Air semprot: ± ${waterLiters} Liter (${tanks} tangki 16L) untuk ${areaLabel} m²`;
    totalProductGuide = `Takaran acuan: ${chosen.dose}`;
    perMixGuide = `Ikuti takaran ${chosen.dose} per tangki semprot 16L.`;
  }

  return { tanks, waterLiters, tankGuide, totalProductGuide, perMixGuide, lastForPest, chosen };
};

window.CROP_HARVEST_DAYS = {
  "Bayam": 25,
  "Kangkung": 28,
  "Sawi / Pakcoy": 35,
  "Selada": 40,
  "Timun": 45,
  "Lobak": 50,
  "Kacang Panjang": 55,
  "Buncis": 55,
  "Bawang Merah": 65,
  "Kacang Hijau": 65,
  "Semangka": 70,
  "Terong": 75,
  "Melon": 75,
  "Brokoli": 75,
  "Tomat": 80,
  "Labu": 80,
  "Kubis / Kol": 85,
  "Wortel": 85,
  "Kedelai": 85,
  "Cabai Merah": 95,
  "Jagung": 95,
  "Kacang Tanah": 95,
  "Stroberi": 95,
  "Cabai Rawit": 100,
  "Kentang": 100,
  "Sorgum": 100,
  "Tembakau": 100,
  "Bawang Putih": 110,
  "Padi Sawah": 115,
  "Padi Gogo": 115,
  "Ubi Jalar": 120,
  "Talas": 210,
  "Singkong": 240,
  "Pepaya": 240,
  "Jahe": 240,
  "Pisang": 300,
  "Nanas": 365,
  "Jeruk": 365,
  "Mangga": 365,
  "Alpukat": 365,
  "Durian": 365,
  "Kopi": 365,
  "Kakao": 365,
  "Teh": 365,
  "Tebu": 365,
  "Kelapa Sawit": 365,
  "Karet": 365,
  "Cengkeh": 365
};

window.normalizeIndonesianCropName = function(cropName) {
  const raw = String(cropName || "").trim();
  if (!raw) return "";
  const profile = window.findCropProfile(raw);
  return profile ? profile.name : raw;
};

window.getCropHarvestDays = function(cropName) {
  const normalized = window.normalizeIndonesianCropName(cropName);
  if (!normalized) return 90;
  const entries = Object.entries(window.CROP_HARVEST_DAYS);
  const exact = entries.find(([k]) => k.toLowerCase() === normalized.toLowerCase());
  if (exact) return exact[1];
  const lower = normalized.toLowerCase();
  const partial = entries.find(([k]) => {
    const kl = k.toLowerCase();
    return lower.includes(kl) || kl.includes(lower);
  });
  return partial ? partial[1] : 90;
};

window.suggestedPhaseForHst = function(hst) {
  const n = Number(hst) || 0;
  if (n <= 0) return "pratanam";
  if (n <= 35) return "vegetatif";
  return "generatif";
};

window.phaseDisplayLabel = function(phase) {
  const p = String(phase || "").toLowerCase();
  if (p === "pratanam") return "Pra-Tanam";
  if (p === "vegetatif") return "Vegetatif";
  if (p === "generatif") return "Generatif";
  return "Vegetatif";
};

window.soilDisplayLabel = function(soilType) {
  const s = String(soilType || "").toLowerCase();
  if (s === "pasir") return "Berpasir";
  if (s === "liat") return "Liat";
  if (s === "gambut") return "Gambut";
  return "Lempung";
};

window.computeHstFromStart = function(startDateEpochMs, nowMs = Date.now()) {
  if (!startDateEpochMs || startDateEpochMs <= 0) return 0;
  return Math.max(0, Math.floor((nowMs - startDateEpochMs) / 86400000));
};
