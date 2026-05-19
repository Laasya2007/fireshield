// server/admin-listener.js
const admin = require("firebase-admin");
const path = require("path");
const fs = require("fs");

const keyPath = path.join(__dirname, "serviceAccountKey.json");
if (!fs.existsSync(keyPath)) {
  console.error("Missing serviceAccountKey.json in server/ - please add it.");
  process.exit(1);
}
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://fireshield-innov-default-rtdb.firebaseio.com"
});

const db = admin.database();
console.log("🔥 FireShield admin listener started.");

// in-memory window of recent readings per device
const recent = {}; // deviceId -> array of readings (sorted by ts)

// thresholds and rules (tweak for your hardware)
const THRESHOLDS = {
  TEMP_FIRE: 70,       // temp >= this considered high (deg C)
  TEMP_RISE_MS: 300000, // check temp rise in past 5 minutes
  TEMP_RISE_DELTA: 10, // degrees rise within window flag
  GAS_HIGH: 300,       // example MQ2 analog pct threshold or raw
  FLAME_ACTIVE: 1
};

// helper to push timeline event
async function logEvent(msg, deviceId) {
  const obj = { ts: Date.now(), msg, deviceId };
  await db.ref("serverLogs/events").push(obj);
  // also keep per-device log
  if (deviceId) await db.ref(`serverLogs/deviceEvents/${deviceId}`).push(obj);
}

// write command
async function writeCommand(deviceId, commandObj) {
  await db.ref(`commands/${deviceId}/latest`).set(commandObj);
  await db.ref(`serverLogs/commands/${deviceId}`).push({ received: commandObj, ts: Date.now() });
  await logEvent(`Command sent: ${commandObj.command} (${commandObj.by})`, deviceId);
}

// dedupe helper
const lastDecisionTs = {}; // deviceId -> ts

// simplest listener: watch "readings/<device>" child_added
db.ref("readings").on("child_added", (snap) => {
  // when a new device subtree is created, attach nested listener
  const deviceId = snap.key;
  attachReadingListener(deviceId);
});

function attachReadingListener(deviceId) {
  const rref = db.ref(`readings/${deviceId}`);
  rref.on("child_added", async (rsnap) => {
    const data = rsnap.val();
    if (!data || !data.ts) return;
    await processReading(deviceId, data);
  });

  rref.on("child_changed", async (rsnap) => {
    const data = rsnap.val();
    if (!data || !data.ts) return;
    await processReading(deviceId, data);
  });

  console.log("Attached reading listener for", deviceId);
}

async function processReading(deviceId, reading) {
  // maintain recent list (keep last 20)
  recent[deviceId] = recent[deviceId] || [];
  recent[deviceId].push(reading);
  recent[deviceId] = recent[deviceId].sort((a, b) => a.ts - b.ts).slice(-20);

  // decide: multi-sensor correlation + safety checks
  // reading may include: temp, flame (0/1), gas (raw or pct)
  const r = reading;
  const temp = Number(r.temp || 0);
  const flame = Number(r.flame || 0);
  const gas = Number(r.gasRaw ?? r.gas ?? 0);

  // compute temp rise over configured window
  const now = Date.now();
  const windowStart = now - THRESHOLDS.TEMP_RISE_MS;
  const windowReadings = recent[deviceId].filter(x => x.ts >= windowStart);
  const oldest = windowReadings[0];
  const tempRise = oldest ? (temp - (Number(oldest.temp || 0))) : 0;

  // apply multi-sensor correlation rules
  // require at least two indicators to be "alarming"
  const tempAlarm = temp >= THRESHOLDS.TEMP_FIRE || tempRise >= THRESHOLDS.TEMP_RISE_DELTA;
  const flameAlarm = flame === THRESHOLDS.FLAME_ACTIVE;
  const gasAlarm = gas >= THRESHOLDS.GAS_HIGH;

  const alarms = [tempAlarm, flameAlarm, gasAlarm].filter(Boolean).length;

  // avoid repeating decisions too frequently
  const lastTs = lastDecisionTs[deviceId] || 0;
  if (Date.now() - lastTs < 5000) {
    // too soon since last decision — skip
    return;
  }

  // safety logic: block pump if gas extremely high or if conditions indicate electrical short
  const blockPump = (gasAlarm && !flameAlarm) || (tempRise > 40); // example safety rules

  // Decision matrix
  // If 2+ alarms => fire confirmed -> write ALERT and optionally PUMP_OFF or PUMP_ON depending on policy
  try {
    if (alarms >= 2 && !blockPump) {
      // confirmed fire — trigger alert & pump on (example)
      const cmd = { command: "PUMP_ON", by: "server-logic", ts: Date.now(), reason: { tempAlarm, flameAlarm, gasAlarm, temp, gas, flame } };
      await writeCommand(deviceId, cmd);
      await logEvent(`Fire confirmed (alarms=${alarms}) -> PUMP_ON`, deviceId);
      lastDecisionTs[deviceId] = Date.now();
    } else if (alarms >= 2 && blockPump) {
      // alert but block pump for safety
      const cmd = { command: "ALERT_ONLY", by: "server-logic", ts: Date.now(), reason: { tempAlarm, flameAlarm, gasAlarm, tempRise, gas, flame } };
      await writeCommand(deviceId, cmd);
      await logEvent(`Fire confirmed but pump blocked (safety)`, deviceId);
      lastDecisionTs[deviceId] = Date.now();
    } else if (alarms === 1) {
      // single alarm: raise warning but don't activate pump
      const cmd = { command: "WARN", by: "server-logic", ts: Date.now(), reason: { tempAlarm, flameAlarm, gasAlarm } };
      await writeCommand(deviceId, cmd);
      await logEvent(`Single-sensor warning (alarms=1)`, deviceId);
      lastDecisionTs[deviceId] = Date.now();
    } else {
      // no alarm, optionally clear any previous processed flag
      // nothing to do
    }
  } catch (e) {
    console.error("processReading error:", e);
    await logEvent(`processReading error: ${String(e)}`, deviceId);
  }
}
