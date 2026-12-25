# Netlist & Pemetaan Pin — SahabaTani Smart Soil Tester (KiCad / EasyEDA)

Gunakan tabel koneksi ini saat merangkai skematik di **KiCad** atau **EasyEDA** agar 100% sinkron dengan firmware `simulasi_wokwi`:

| Komponen | Pin Komponen | Terhubung ke (ESP32 / Net) | Keterangan |
| :--- | :--- | :--- | :--- |
| **OLED SSD1306** | VCC / GND | `3V3` / `GND` | Daya layar |
| **OLED SSD1306** | SDA / SCL | `GPIO21` / `GPIO22` | Komunikasi I2C |
| **Tombol POWER** | Pin 1 / Pin 2 | `GPIO32` / `GND` | Input Pull-up |
| **Tombol UKUR** | Pin 1 / Pin 2 | `GPIO33` / `GND` | Input Pull-up |
| **Tombol KAL** | Pin 1 / Pin 2 | `GPIO25` / `GND` | Input Pull-up |
| **Tombol PETAK** | Pin 1 / Pin 2 | `GPIO26` / `GND` | Input Pull-up |
| **LED Merah / Hijau / Biru** | Anoda (+) | `GPIO14` / `GPIO27` / `GPIO12` | Masing-masing seri **Resistor 220Ω** ke `GND` |
| **Buzzer** | (+) / (-) | `GPIO13` / `GND` | Nada startup & notifikasi |
| **Sensor Tanah** | VCC / GND | `3V3` (atau `5V`) / `GND` | Sesuaikan modul sensor |
| **Sensor Tanah** | Sinyal / Data | `GPIO34` (Analog) / `GPIO16-17` (UART) | Pembacaan pH, Kelembapan, Suhu, NPK |
| **TP4056 + Baterai 18650** | OUT+ / OUT- | `VIN` (atau Switch Power) / `GND` | Catu daya portabel |
