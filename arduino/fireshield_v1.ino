// FireShield_with_temp.ino (edited for new connections & improved debug)
// ESP32: Flame sensor (digital), MQ analog, DS18B20 temp, Relay (motor)
// Read interval: 10 seconds, non-blocking relay

#include <OneWire.h>
#include <DallasTemperature.h>

// Pins
const int PIN_FLAME = 15;
const int PIN_MQ    = 34;
const int PIN_RELAY = 5;
const int PIN_DS18B20 = 4; // data line for DS18B20 (must have 4.7k pull-up to 3.3V)

// Timing & thresholds
const unsigned long READ_INTERVAL_MS = 10000UL; // 10 seconds
const int MQ_ALERT_THRESHOLD = 600; // tune after calibration
const bool RELAY_ACTIVE_LOW = true; // set true if relay activates when IN is LOW
const unsigned long RELAY_ON_MS = 2000; // ms to keep relay ON when triggered

// DS18B20 setup
OneWire oneWire(PIN_DS18B20);
DallasTemperature sensors(&oneWire);

// State
unsigned long lastReadMillis = 0;
unsigned long relayOffAt = 0; // 0 => no auto-off scheduled (indefinite)
bool relayState = false;

void setup(){
  Serial.begin(115200);
  delay(50);
  Serial.println("\nFireShield (with DS18B20) starting...");

  // Flame input: use internal pull-up (common for modules that pull LOW when flame present)
  pinMode(PIN_FLAME, INPUT_PULLUP);

  // Relay pin
  pinMode(PIN_RELAY, OUTPUT);
  if (RELAY_ACTIVE_LOW) digitalWrite(PIN_RELAY, HIGH);
  else digitalWrite(PIN_RELAY, LOW);

  // ADC config for MQ
  analogReadResolution(12);
  analogSetPinAttenuation(PIN_MQ, ADC_11db);

  // DS18B20 init & debug
  sensors.begin();
  Serial.print("DS18B20 device count (library): ");
  Serial.println(sensors.getDeviceCount());
  Serial.println("Make sure DS18B20 DQ has a 4.7k pull-up to 3.3V and VDD is 3.3V.");

  // If devices found, print addresses to help debug wiring
  if (sensors.getDeviceCount() > 0) {
    DeviceAddress addr;
    for (int i = 0; i < sensors.getDeviceCount(); ++i) {
      if (sensors.getAddress(addr, i)) {
        Serial.print("DS18B20 addr ");
        for (uint8_t j = 0; j < 8; j++) {
          if (addr[j] < 16) Serial.print('0');
          Serial.print(addr[j], HEX);
        }
        Serial.println();
      } else {
        Serial.printf("Could not read address for index %d\n", i);
      }
    }
  }
}

void loop(){
  unsigned long now = millis();

  if (now - lastReadMillis >= READ_INTERVAL_MS){
    lastReadMillis = now;
    performReadCycle();
  }

  // Only auto-turn-off if an off time was scheduled (relayOffAt != 0)
  if (relayState && relayOffAt != 0 && now >= relayOffAt){
    setRelay(false);
    relayOffAt = 0;
  }
}

void performReadCycle(){
  // Flame (module expected to pull line LOW when flame present)
  int flameRaw = digitalRead(PIN_FLAME);
  bool flameDetected = (flameRaw == LOW); // LOW = flame
  Serial.print("[Flame] ");
  Serial.print(flameDetected ? "FIRE DETECTED" : "No flame");
  Serial.print(" (raw=");
  Serial.print(flameRaw);
  Serial.println(")");

  // MQ
  int mqRaw = analogRead(PIN_MQ);
  int mqPct = map(constrain(mqRaw, 0, 4095), 0, 4095, 0, 100);
  Serial.print("[MQ] raw=");
  Serial.print(mqRaw);
  Serial.print(" approxPct=");
  Serial.print(mqPct);
  Serial.println("%");
  if (mqRaw > MQ_ALERT_THRESHOLD) Serial.println(" >> Gas alert: raw above threshold!");

  // Temperature (DS18B20)
  sensors.requestTemperatures();
  float tempC = sensors.getTempCByIndex(0);
  if (tempC == DEVICE_DISCONNECTED_C) {
    Serial.println("[Temp] Error: DS18B20 not found or disconnected");
  } else {
    Serial.print("[Temp] ");
    Serial.print(tempC, 2);
    Serial.println(" °C");
  }

  // Relay decisions (flame has priority)
  if (flameDetected){
    Serial.println("Action: Flame -> activating relay.");
    activateRelayFor(RELAY_ON_MS);
    // If you want indefinite hold while flame present, change to setRelay(true) and relayOffAt = 0
  } else if (mqRaw > MQ_ALERT_THRESHOLD + 200){
    Serial.println("Action: Very high gas -> toggling relay briefly.");
    activateRelayFor(1500);
  } else {
    Serial.println("Action: None.");
  }

  // Summary line for demo readability
  Serial.println("-------------------------------");
}

void activateRelayFor(unsigned long ms){
  setRelay(true);
  relayOffAt = millis() + ms;
}

void setRelay(bool on){
  relayState = on;
  if (RELAY_ACTIVE_LOW) digitalWrite(PIN_RELAY, on ? LOW : HIGH);
  else digitalWrite(PIN_RELAY, on ? HIGH : LOW);
  Serial.print("[Relay] ");
  Serial.println(on ? "ON" : "OFF");
}
