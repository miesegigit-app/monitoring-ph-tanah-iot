#define USE_BLUETOOTH    0  // 0 = Simulasi Wokwi (Wi-Fi), 1 = ESP32 Asli (Wi-Fi + Bluetooth)
#define USE_WIFI_MANAGER 0  // 0 = Simulasi Wokwi (Wokwi-GUEST), 1 = ESP32 Asli (Captive Portal)

#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#if USE_WIFI_MANAGER
#include <WiFiManager.h>
#endif
#if USE_BLUETOOTH
#include <BluetoothSerial.h>
#endif
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <OneWire.h>
#include <DallasTemperature.h>
#include <LittleFS.h>
#define SD LittleFS

// ==============================================================================
// URL FIREBASE REALTIME DATABASE
// ==============================================================================
const char* FIREBASE_DB_URL = "https://monitoring-ph-tanah-iot-default-rtdb.asia-southeast1.firebasedatabase.app";

const char* WIFI_SSID = "Wokwi-GUEST";
const char* WIFI_PASS = "";

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

// Pin Definitions
const int PIN_PH        = 34;
const int PIN_MOIST     = 35;
const int PIN_NPK       = 32;
const int PIN_DS18B20   = 15;
const int PIN_BTN_UKUR  = 4;
const int PIN_BTN_KAL   = 5;
const int PIN_BTN_PETAK = 19;
const int PIN_BTN_PWR   = 33;
const int PIN_BUZZER    = 18;
const int PIN_LED_RED   = 25;
const int PIN_LED_GREEN = 26;
const int PIN_LED_BLUE  = 27;

// Penyimpanan Internal ESP32 (LittleFS, tanpa modul MicroSD)
bool sdReady = false;

OneWire oneWire(PIN_DS18B20);
DallasTemperature sensors(&oneWire);
#if USE_BLUETOOTH
BluetoothSerial SerialBT;
#endif

float calOffset = 0.0;
bool buzzerEnabled = true;
bool deviceOn = false;
bool isSleeping = false;
unsigned long lastActivityTime = 0;

const char* DEFAULT_PETAK[] = {"Petak Utara", "Petak Selatan", "Petak Timur", "Petak Barat", "Petak Tengah"};
String petakList[10];
int petakCount = 0;
int petakIdx = 0;

void loadPetakFromSD() {
  petakCount = 0;
  if (sdReady && SD.exists("/lahan.txt")) {
    File f = SD.open("/lahan.txt", FILE_READ);
    while (f.available() && petakCount < 10) {
      String line = f.readStringUntil('\n');
      line.trim();
      if (line.length() > 0) petakList[petakCount++] = line;
    }
    f.close();
  }
  if (petakCount == 0) {
    for (int i = 0; i < 5; i++) petakList[i] = DEFAULT_PETAK[i];
    petakCount = 5;
  }
}

void syncLahanFromFirebase() {
  if (WiFi.status() != WL_CONNECTED) return;
  WiFiClientSecure client;
  client.setInsecure();
  HTTPClient http;
  String url = String(FIREBASE_DB_URL) + "/soil_ph/config/lahan.json";
  http.begin(client, url);
  int code = http.GET();
  if (code == 200) {
    String body = http.getString();
    body.trim();
    if (body != "null" && body.startsWith("[")) {
      body.replace("[", ""); body.replace("]", ""); body.replace("\"", "");
      petakCount = 0;
      if (sdReady) SD.remove("/lahan.txt");
      File f = sdReady ? SD.open("/lahan.txt", FILE_WRITE) : File();
      int start = 0;
      while (start < body.length() && petakCount < 10) {
        int comma = body.indexOf(',', start);
        String item = (comma == -1) ? body.substring(start) : body.substring(start, comma);
        item.trim();
        if (item.length() > 0) {
          petakList[petakCount++] = item;
          if (f) f.println(item);
        }
        if (comma == -1) break;
        start = comma + 1;
      }
      if (f) f.close();
      if (petakIdx >= petakCount) petakIdx = 0;
    }
  }
  http.end();
}

void saveOfflineQueue(const String& payload) {
  if (!sdReady) return;
  File f = SD.open("/queue.txt", FILE_APPEND);
  if (f) {
    f.println(payload);
    f.close();
    Serial.println(F("Disimpan ke MicroSD (/queue.txt)"));
  }
}

void flushOfflineQueue() {
  if (!sdReady || WiFi.status() != WL_CONNECTED || !SD.exists("/queue.txt")) return;
  File f = SD.open("/queue.txt", FILE_READ);
  if (!f) return;
  WiFiClientSecure client;
  client.setInsecure();
  HTTPClient http;
  String histUrl = String(FIREBASE_DB_URL) + "/soil_ph/history.json";
  bool allOk = true;
  while (f.available()) {
    String line = f.readStringUntil('\n');
    line.trim();
    if (line.length() > 0) {
      http.begin(client, histUrl);
      http.addHeader("Content-Type", "application/json");
      int code = http.POST(line);
      http.end();
      if (code < 200 || code >= 300) { allOk = false; break; }
    }
  }
  f.close();
  if (allOk) {
    SD.remove("/queue.txt");
    Serial.println(F("Antrean MicroSD berhasil dikirim ke Firebase!"));
  }
}

void beep(int count, int ms = 80) {
  if (!buzzerEnabled) return;
  for (int i = 0; i < count; i++) {
    tone(PIN_BUZZER, 2000, ms);
    delay(ms + 60);
  }
}

void setStatusLED(const char* status) {
  digitalWrite(PIN_LED_RED,   strcmp(status, "Asam") == 0 ? HIGH : LOW);
  digitalWrite(PIN_LED_GREEN, strcmp(status, "Netral") == 0 ? HIGH : LOW);
  digitalWrite(PIN_LED_BLUE,  strcmp(status, "Basa") == 0 ? HIGH : LOW);
}

const char* mapNPK(int raw) {
  if (raw < 1365) return "Kurang";
  if (raw < 2730) return "Cukup";
  return "Tinggi";
}

void calibratePH7() {
  int raw = analogRead(PIN_PH);
  float rawPh = (raw / 4095.0) * 14.0;
  calOffset = 7.0 - rawPh;

  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(8, 22);
  display.println(F("Kalibrasi OK (pH 7.0)"));
  display.setCursor(8, 38);
  display.print(F("Offset: "));
  display.println(calOffset, 2);
  display.display();

  Serial.printf("Kalibrasi pH 7.0 OK! Offset: %.2f\n", calOffset);
  beep(1, 150);
  delay(1000);
}

void measureAndSend(bool withBeep) {
  sensors.requestTemperatures();
  float suhu = sensors.getTempCByIndex(0);
  if (suhu == DEVICE_DISCONNECTED_C || suhu < -50) suhu = 25.0;

  int rawPh = analogRead(PIN_PH);
  float basePh = (rawPh / 4095.0) * 14.0;
  // Kompensasi suhu sederhana terhadap referensi 25C
  float ph = basePh + calOffset + ((suhu - 25.0) * 0.003);
  ph = constrain(ph, 0.0, 14.0);

  int kelembapan = map(analogRead(PIN_MOIST), 0, 4095, 0, 100);
  int rawNpk = analogRead(PIN_NPK);
  int ec = map(rawNpk, 0, 4095, 50, 450);
  const char* nVal = mapNPK(rawNpk);
  const char* pVal = mapNPK(constrain(rawNpk + 200, 0, 4095));
  const char* kVal = mapNPK(constrain(rawNpk - 200, 0, 4095));

  const char* status = (ph < 6.5) ? "Asam" : (ph <= 7.5 ? "Netral" : "Basa");
  setStatusLED(status);

  if (withBeep) {
    if (ph < 5.0) beep(2, 100); // Kritis / terlalu asam
    else beep(1, 70);
  }

  // Tampilkan ringkasan di OLED
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0);
  display.printf("[%s]\n", petakList[petakIdx].c_str());
  display.drawLine(0, 10, 127, 10, SSD1306_WHITE);
  display.setCursor(0, 14);
  display.printf("pH: %.1f (%s)\n", ph, status);
  display.setCursor(0, 26);
  display.printf("Suhu: %.1fC | Air:%d%%\n", suhu, kelembapan);
  display.setCursor(0, 38);
  display.printf("NPK : %s\n", nVal);
  display.setCursor(0, 52);
  display.print(WiFi.status() == WL_CONNECTED ? F("WiFi: OK") : F("WiFi: Offline"));
  display.display();

  String npkSummary = "N:" + String(nVal) + " P:" + String(pVal) + " K:" + String(kVal);
  String payload = "{\"petak\":\"" + petakList[petakIdx] + "\"" +
                   ",\"ph\":" + String(ph, 2) +
                   ",\"suhu\":" + String(suhu, 1) +
                   ",\"kelembapan\":" + String(kelembapan) +
                   ",\"moisture\":" + String(kelembapan) +
                   ",\"ec\":" + String(ec) +
                   ",\"n\":\"" + String(nVal) + "\"" +
                   ",\"p\":\"" + String(pVal) + "\"" +
                   ",\"k\":\"" + String(kVal) + "\"" +
                   ",\"npk\":\"" + npkSummary + "\"" +
                   ",\"status\":\"" + String(status) + "\"" +
                   ",\"kalibrasi_offset\":" + String(calOffset, 2) + "}";
  Serial.println(payload);
#if USE_BLUETOOTH
  SerialBT.println(payload);
#endif

  if (WiFi.status() == WL_CONNECTED && String(FIREBASE_DB_URL).indexOf("YOUR_PROJECT_ID") == -1) {
    WiFiClientSecure client;
    client.setInsecure();
    HTTPClient http;
    String url = String(FIREBASE_DB_URL) + "/soil_ph/latest.json";
    http.begin(client, url);
    http.addHeader("Content-Type", "application/json");
    int code = http.PUT(payload);
    Serial.printf("Firebase PUT -> %d\n", code);
    http.end();

    // Jika tombol UKUR ditekan, simpan juga ke riwayat laporan (/soil_ph/history.json)
    if (withBeep) {
      flushOfflineQueue();
      String histUrl = String(FIREBASE_DB_URL) + "/soil_ph/history.json";
      http.begin(client, histUrl);
      http.addHeader("Content-Type", "application/json");
      int hCode = http.POST(payload);
      Serial.printf("Firebase POST history -> %d\n", hCode);
      http.end();
      if (hCode < 200 || hCode >= 300) saveOfflineQueue(payload);
    }
  } else if (withBeep) {
    saveOfflineQueue(payload);
  }
}

void setup() {
  Serial.begin(115200);
#if USE_BLUETOOTH
  SerialBT.begin("SahabatTani-ESP32");
#endif
  pinMode(PIN_BTN_UKUR, INPUT_PULLUP);
  pinMode(PIN_BTN_KAL, INPUT_PULLUP);
  pinMode(PIN_BTN_PETAK, INPUT_PULLUP);
  pinMode(PIN_BTN_PWR, INPUT_PULLUP);
  pinMode(PIN_BUZZER, OUTPUT);
  pinMode(PIN_LED_RED, OUTPUT);
  pinMode(PIN_LED_GREEN, OUTPUT);
  pinMode(PIN_LED_BLUE, OUTPUT);

  Wire.begin(21, 22);
  sensors.begin();

  sdReady = LittleFS.begin(true);
  Serial.println(sdReady ? F("LittleFS: OK") : F("LittleFS: Gagal"));
  loadPetakFromSD();

  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println(F("SSD1306 gagal"));
    for (;;);
  }

  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(10, 24);
  display.println(F("Menghubungkan WiFi..."));
  display.display();

#if USE_WIFI_MANAGER
  WiFiManager wm;
  display.clearDisplay();
  display.setCursor(4, 18);
  display.println(F("WiFi: SahabatTani-Setup"));
  display.setCursor(4, 34);
  display.println(F("Atur lewat HP jika baru"));
  display.display();
  wm.autoConnect("SahabatTani-Setup");
#else
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  int tries = 0;
  while (WiFi.status() != WL_CONNECTED && tries < 20) {
    delay(300);
    tries++;
  }
#endif
  syncLahanFromFirebase();
  flushOfflineQueue();
  display.clearDisplay();
  display.display();
  display.ssd1306_command(SSD1306_DISPLAYOFF);
}

void showBatteryCheck() {
  int batt = 85; // Simulasi 85% baterai
  digitalWrite(PIN_LED_RED, HIGH);
  digitalWrite(PIN_LED_GREEN, HIGH);
  digitalWrite(PIN_LED_BLUE, HIGH);
  display.ssd1306_command(SSD1306_DISPLAYON);
  display.clearDisplay();
  display.setCursor(15, 22);
  display.printf("Baterai: %d%%\n", batt);
  display.display();
  delay(1500);
  digitalWrite(PIN_LED_RED, LOW);
  digitalWrite(PIN_LED_GREEN, LOW);
  digitalWrite(PIN_LED_BLUE, LOW);
  if (!deviceOn) {
    display.ssd1306_command(SSD1306_DISPLAYOFF);
  } else {
    measureAndSend(false);
  }
}

void dronePowerSequence(bool turnOn) {
  if (turnOn) {
    display.ssd1306_command(SSD1306_DISPLAYON);
    display.clearDisplay();
    display.setCursor(20, 26);
    display.println(F("Menyalakan..."));
    display.display();
    const int notesOn[] = {1047, 1319, 1568}; // Nada naik khas DJI (C6 - E6 - G6)
    for (int i = 0; i < 3; i++) {
      digitalWrite(PIN_LED_RED, i == 0);
      digitalWrite(PIN_LED_GREEN, i == 1);
      digitalWrite(PIN_LED_BLUE, i == 2);
      if (buzzerEnabled) tone(PIN_BUZZER, notesOn[i], 140);
      delay(250);
    }
    noTone(PIN_BUZZER);
    for (int i = 0; i < 2; i++) {
      digitalWrite(PIN_LED_RED, LOW); digitalWrite(PIN_LED_GREEN, LOW); digitalWrite(PIN_LED_BLUE, LOW);
      delay(90);
      digitalWrite(PIN_LED_RED, HIGH); digitalWrite(PIN_LED_GREEN, HIGH); digitalWrite(PIN_LED_BLUE, HIGH);
      if (buzzerEnabled) tone(PIN_BUZZER, 2093, 90); // C7 tit-tit
      delay(110);
    }
    noTone(PIN_BUZZER);
    deviceOn = true;
    measureAndSend(false);
  } else {
    display.clearDisplay();
    display.setCursor(20, 26);
    display.println(F("Mematikan..."));
    display.display();
    const int notesOff[] = {1568, 1319, 1047}; // Nada turun khas DJI (G6 - E6 - C6)
    for (int i = 0; i < 3; i++) {
      digitalWrite(PIN_LED_RED, i <= 2);
      digitalWrite(PIN_LED_GREEN, i <= 1);
      digitalWrite(PIN_LED_BLUE, i == 0);
      if (buzzerEnabled) tone(PIN_BUZZER, notesOff[i], 140);
      delay(250);
    }
    noTone(PIN_BUZZER);
    for (int i = 0; i < 2; i++) {
      digitalWrite(PIN_LED_RED, HIGH); digitalWrite(PIN_LED_GREEN, HIGH); digitalWrite(PIN_LED_BLUE, HIGH);
      if (buzzerEnabled) tone(PIN_BUZZER, 1047, 80);
      delay(90);
      digitalWrite(PIN_LED_RED, LOW); digitalWrite(PIN_LED_GREEN, LOW); digitalWrite(PIN_LED_BLUE, LOW);
      delay(100);
    }
    noTone(PIN_BUZZER);
    display.ssd1306_command(SSD1306_DISPLAYOFF);
    deviceOn = false;
  }
}

void loop() {
  // Tombol POWER gaya Drone (Tekan 1x = Cek Baterai; Tekan 1x + Tahan = ON/OFF)
  if (digitalRead(PIN_BTN_PWR) == LOW) {
    delay(50);
    if (digitalRead(PIN_BTN_PWR) == LOW) {
      while (digitalRead(PIN_BTN_PWR) == LOW) delay(20); // Tunggu lepas klik pertama
      unsigned long wait2 = millis();
      bool secondPress = false;
      while (millis() - wait2 < 1200) {
        if (digitalRead(PIN_BTN_PWR) == LOW) { secondPress = true; break; }
        delay(20);
      }
      if (!secondPress) {
        showBatteryCheck();
      } else {
        unsigned long holdStart = millis();
        while (digitalRead(PIN_BTN_PWR) == LOW && (millis() - holdStart < 800)) {
          delay(20);
        }
        if (millis() - holdStart >= 800) {
          dronePowerSequence(!deviceOn);
          while (digitalRead(PIN_BTN_PWR) == LOW) delay(20);
        }
      }
    }
  }

  if (!deviceOn) { isSleeping = false; return; }
  if (lastActivityTime == 0) lastActivityTime = millis();
  if (digitalRead(PIN_BTN_PETAK) == LOW || digitalRead(PIN_BTN_KAL) == LOW || digitalRead(PIN_BTN_UKUR) == LOW) {
    lastActivityTime = millis();
    if (isSleeping) {
      isSleeping = false;
      display.ssd1306_command(SSD1306_DISPLAYON);
      delay(150);
      return;
    }
  }
  unsigned long idleMs = millis() - lastActivityTime;
  if (!isSleeping && idleMs >= 30000UL) {
    isSleeping = true;
    display.ssd1306_command(SSD1306_DISPLAYOFF);
  }
  if (idleMs >= 60000UL) {
    isSleeping = false;
    lastActivityTime = 0;
    display.ssd1306_command(SSD1306_DISPLAYON);
    dronePowerSequence(false);
    return;
  }
  if (digitalRead(PIN_BTN_PETAK) == LOW) {
    delay(50);
    if (digitalRead(PIN_BTN_PETAK) == LOW) {
      unsigned long t0 = millis();
      while (digitalRead(PIN_BTN_PETAK) == LOW && (millis() - t0 < 3000)) {
        delay(50);
      }
      if (millis() - t0 >= 3000) {
        buzzerEnabled = !buzzerEnabled;
        display.clearDisplay();
        display.setCursor(10, 26);
        display.println(buzzerEnabled ? F("Buzzer: AKTIF") : F("Buzzer: SENYAP"));
        display.display();
        if (buzzerEnabled) beep(1, 100);
        delay(800);
        measureAndSend(false);
      } else {
        syncLahanFromFirebase();
        petakIdx = (petakIdx + 1) % petakCount;
        beep(1, 50);
        measureAndSend(false);
      }
    }
  }

  if (digitalRead(PIN_BTN_KAL) == LOW) {
    delay(50);
    if (digitalRead(PIN_BTN_KAL) == LOW) {
      unsigned long t0 = millis();
      while (digitalRead(PIN_BTN_KAL) == LOW && (millis() - t0 < 5000)) {
        delay(50);
      }
      if (millis() - t0 >= 5000) {
        display.clearDisplay();
        display.setCursor(10, 26);
        display.println(F("Reset WiFi..."));
        display.display();
        beep(2, 120);
#if USE_WIFI_MANAGER
        WiFiManager wm;
        wm.resetSettings();
#endif
        ESP.restart();
      } else {
        calibratePH7();
        measureAndSend(false);
      }
    }
  }

  if (digitalRead(PIN_BTN_UKUR) == LOW) {
    delay(50);
    if (digitalRead(PIN_BTN_UKUR) == LOW) {
      measureAndSend(true);
      while (digitalRead(PIN_BTN_UKUR) == LOW) delay(20);
    }
  }
}
