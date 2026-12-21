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
const int PIN_BUZZER    = 18;
const int PIN_LED_RED   = 25;
const int PIN_LED_GREEN = 26;
const int PIN_LED_BLUE  = 27;

OneWire oneWire(PIN_DS18B20);
DallasTemperature sensors(&oneWire);
#if USE_BLUETOOTH
BluetoothSerial SerialBT;
#endif

float calOffset = 0.0;
unsigned long lastSend = 0;

const char* PETAK_LIST[] = {"Petak Utara", "Petak Selatan", "Petak Timur", "Petak Barat", "Petak Tengah"};
const int PETAK_COUNT = 5;
int petakIdx = 0;

void beep(int count, int ms = 80) {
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
  display.printf("[%s]\n", PETAK_LIST[petakIdx]);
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
  String payload = "{\"petak\":\"" + String(PETAK_LIST[petakIdx]) + "\"" +
                   ",\"ph\":" + String(ph, 2) +
                   ",\"suhu\":" + String(suhu, 1) +
                   ",\"kelembapan\":" + String(kelembapan) +
                   ",\"moisture\":" + String(kelembapan) +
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
      String histUrl = String(FIREBASE_DB_URL) + "/soil_ph/history.json";
      http.begin(client, histUrl);
      http.addHeader("Content-Type", "application/json");
      int hCode = http.POST(payload);
      Serial.printf("Firebase POST history -> %d\n", hCode);
      http.end();
    }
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
  pinMode(PIN_BUZZER, OUTPUT);
  pinMode(PIN_LED_RED, OUTPUT);
  pinMode(PIN_LED_GREEN, OUTPUT);
  pinMode(PIN_LED_BLUE, OUTPUT);

  Wire.begin(21, 22);
  sensors.begin();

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
  measureAndSend(false);
}

void loop() {
  if (digitalRead(PIN_BTN_PETAK) == LOW) {
    delay(50);
    if (digitalRead(PIN_BTN_PETAK) == LOW) {
      petakIdx = (petakIdx + 1) % PETAK_COUNT;
      beep(1, 50);
      measureAndSend(false);
      lastSend = millis();
      while (digitalRead(PIN_BTN_PETAK) == LOW) delay(20);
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
        lastSend = millis();
      }
    }
  }

  if (digitalRead(PIN_BTN_UKUR) == LOW) {
    delay(50);
    if (digitalRead(PIN_BTN_UKUR) == LOW) {
      measureAndSend(true);
      lastSend = millis();
      while (digitalRead(PIN_BTN_UKUR) == LOW) delay(20);
    }
  }

  if (millis() - lastSend >= 3000) {
    measureAndSend(false);
    lastSend = millis();
  }
}
