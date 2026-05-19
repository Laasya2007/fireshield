// test-device.js - improved simulator with optional auth and debug logging
// Run from: C:\Users\LENOVO\Desktop\fireshield-dashboard
// Usage:
//   node test-device.js
// or set an env var (PowerShell):
//   $env:FIREBASE_AUTH="YOUR_TOKEN"; node test-device.js
// or (cmd):
//   set FIREBASE_AUTH=YOUR_TOKEN && node test-device.js

const DB_URL_BASE = "https://fireshield-innov-default-rtdb.firebaseio.com";

// Optionally set your auth token here (or export FIREBASE_AUTH env var instead):
const FIREBASE_AUTH = process.env.FIREBASE_AUTH || ""; // set your token or leave blank for public DB

// Ensure we have fetch available in older node versions
async function getFetch() {
  if (typeof fetch !== "undefined") return fetch;
  try {
    const nodeFetch = await import('node-fetch');
    return nodeFetch.default;
  } catch (e) {
    console.error('Please run: npm install node-fetch (or use Node 18+)');
    throw e;
  }
}

function buildUrl(path) {
  // path should start with "/" and end with ".json" maybe
  const q = FIREBASE_AUTH ? `?auth=${encodeURIComponent(FIREBASE_AUTH)}` : "";
  return `${DB_URL_BASE}${path}${q}`;
}

async function safeFetch(path, method = 'GET', body = null) {
  const fetch = await getFetch();
  const url = buildUrl(path);
  const opts = { method, headers: {} };
  if (body !== null) {
    opts.body = JSON.stringify(body);
    opts.headers['Content-Type'] = 'application/json';
  }
  try {
    const res = await fetch(url, opts);
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch(e) { json = text; }
    console.log(`[HTTP ${res.status}] ${method} ${url} ->`, json);
    if (!res.ok) {
      console.error('HTTP error', res.status, json);
      return { error: json, status: res.status };
    }
    return json;
  } catch (err) {
    console.error('fetch err', err);
    return { error: err.message || err };
  }
}

async function ensureDevice(deviceId) {
  return safeFetch(`/devices/${deviceId}.json`, 'PATCH', {
    lat: 17.385,
    lng: 78.4867,
    note: "Simulated device",
    src: "sim"
  });
}

async function sendReading(deviceId) {
  const reading = {
    src: "sim",
    deviceId,
    temp: Math.round((20 + Math.random() * 60) * 10) / 10,
    flame: Math.random() > 0.95 ? 1 : 0,
    ts: Date.now()
  };

  // ensure device metadata exists
  await ensureDevice(deviceId);

  // write latest reading (PUT)
  await safeFetch(`/latestReadings/${deviceId}.json`, 'PUT', reading);

  // push to history
  await safeFetch(`/history/${deviceId}.json`, 'POST', reading);

  // update lastSeen in devices
  await safeFetch(`/devices/${deviceId}/lastSeen.json`, 'PUT', Date.now());

  console.log('SENT ->', reading);
}

(async () => {
  try {
    console.log('Starting test-device simulator');
    if (!FIREBASE_AUTH) {
      console.log('FIREBASE_AUTH is empty — will attempt unauthenticated writes. If your DB requires auth this will fail.');
    } else {
      console.log('Using FIREBASE_AUTH from env (length=' + FIREBASE_AUTH.length + ')');
    }

    const deviceId = 'fire001-sim';
    await ensureDevice(deviceId);
    console.log('device metadata ensured. sending one immediate reading...');
    await sendReading(deviceId);

    console.log('Starting interval: sending reading every 2s');
    setInterval(() => sendReading(deviceId), 2000);
  } catch (e) {
    console.error('Fatal error in simulator', e);
  }
})();
