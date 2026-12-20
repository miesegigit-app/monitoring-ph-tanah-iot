#include <WiFi.h>
#include <HTTPClient.h>
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

// ==============================================================================
// GANTI DENGAN URL FIREBASE REALTIME DATABASE ANDA (tanpa garis miring di akhir)
// Contoh: "https://soil-ph-demo-default-rtdb.asia-southeast1.firebasedatabase.app"
// ==============================================================================
const char* FIREBASE_DB_URL = "https://monitoring-ph-tanah-iot-default-rtdb.asia-southeast1.firebasedatabase.app";

const char* WIFI_SSID = "Wokwi-GUEST";
const char* WIFI_PASS = "";

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

const int PIN_PH  = 34;
const int PIN_BTN = 4;
unsigned long lastSend = 0;

void sendReading() {
  int raw = analogRead(PIN_PH);
  float ph = (raw / 4095.0) * 14.0;
  const char* status = (ph < 6.5) ? "Asam" : (ph <= 7.5 ? "Netral" : "Basa");

  // Tampilkan di OLED
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0);
  display.println(F("IoT SOIL pH MONITOR"));
  display.drawLine(0, 11, 127, 11, SSD1306_WHITE);

  display.setTextSize(2);
  display.setCursor(0, 18);
  display.print(F("pH: "));
  display.println(ph, 1);

  display.setTextSize(1);
  display.setCursor(0, 42);
  display.print(F("Status: "));
  display.println(status);
  display.setCursor(0, 54);
  display.println(WiFi.status() == WL_CONNECTED ? F("WiFi: OK") : F("WiFi: Offline"));
  display.display();

  // Payload JSON
  String payload = "{\"ph\":" + String(ph, 2) +
                   ",\"status\":\"" + String(status) + "\"" +
                   ",\"timestamp\":\"" + String(millis()) + "\"}";
  Serial.println(payload);

  // Kirim ke Firebase Realtime Database via HTTP PUT
  if (WiFi.status() == WL_CONNECTED && String(FIREBASE_DB_URL).indexOf("YOUR_PROJECT_ID") == -1) {
    HTTPClient http;
    String url = String(FIREBASE_DB_URL) + "/soil_ph/latest.json";
    http.begin(url);
    http.addHeader("Content-Type", "application/json");
    int code = http.PUT(payload);
    Serial.printf("Firebase PUT -> %d\n", code);
    http.end();
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_BTN, INPUT_PULLUP);
  Wire.begin(21, 22);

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

  WiFi.begin(WIFI_SSID, WIFI_PASS);
  int tries = 0;
  while (WiFi.status() != WL_CONNECTED && tries < 20) {
    delay(300);
    tries++;
  }
  sendReading();
}

void loop() {
  if (digitalRead(PIN_BTN) == LOW) {
    delay(50);
    if (digitalRead(PIN_BTN) == LOW) {
      sendReading();
      lastSend = millis();
      while (digitalRead(PIN_BTN) == LOW) delay(20);
    }
  }
  if (millis() - lastSend >= 3000) {
    sendReading();
    lastSend = millis();
  }
}
