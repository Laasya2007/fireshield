// command-listener.js
const DB_URL = "https://fireshield-innov-default-rtdb.firebaseio.com";
const DEVICE_ID = "fire001";

let lastTs = null;

async function poll() {
  try {
    const res = await fetch(`${DB_URL}/commands/${DEVICE_ID}/latest.json`);
    const data = await res.json();

    if (!data || !data.ts) return;

    if (data.ts !== lastTs) {
      lastTs = data.ts;
      console.log("NEW COMMAND:", data);

      if (data.command === "PUMP_ON") {
        console.log("--> Simulating pump ON");
      } else if (data.command === "PUMP_OFF") {
        console.log("--> Simulating pump OFF");
      }
    }
  } catch (err) {
    console.error("poll error:", err);
  }
}

console.log("command-listener started (polling every 1s)...");
setInterval(poll, 1000);
