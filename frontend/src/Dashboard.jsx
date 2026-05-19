# Dark Theme Dashboard — Files & Notes

Below are your project files formatted as a clean, text-based document with headings. Paste each file into the corresponding path in `src/` and ensure `src/index.js` imports `./App.css` (see *Index file note* at the end).

---

## 1) `src/App.css` — Global dark theme + big font

```css
/* ===========================================
   GLOBAL DARK THEME + BIG FONT
=========================================== */

:root {
  --accent-1: #ff7a59;   /* coral */
  --accent-2: #ffd166;   /* yellow */
  --accent-3: #4cc9f0;   /* sky blue */
  --accent-4: #ff4d6d;   /* red-pink */
  --bg: #0b1220;
  --card: #111a2c;
  --muted: #98a0b3;
  --radius: 14px;
}

html, body {
  background: linear-gradient(180deg, #071121 0%, #050d19 100%);
  margin: 0;
  padding: 0;
  font-family: "Inter", "Segoe UI", sans-serif;
  color: #e7edf7;
  font-size: 20px !important;
  overflow-x: hidden;
}

/* ===========================================
   TYPOGRAPHY
=========================================== */

h1, h2, h3, h4, .h4 {
  font-size: 34px !important;
  font-weight: 900;
  text-align: center;
  color: var(--accent-2);
  margin-bottom: 20px;
}

p, div, span, label {
  font-size: 20px !important;
}

/* ===========================================
   GLOBAL BUTTONS
=========================================== */

.btn {
  border: none;
  padding: 14px 22px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 800;
  font-size: 20px !important;
}

.btn-primary {
  background: linear-gradient(90deg,var(--accent-1), #ff5b6b);
  color: white;
  box-shadow: 0 6px 16px rgba(255,90,80,0.3);
}

.btn-outline {
  background: transparent;
  color: var(--accent-2);
  border: 2px solid rgba(255,255,255,0.15);
}

.btn.sm {
  font-size: 18px !important;
  padding: 8px 16px;
}

/* ===========================================
   INPUTS
=========================================== */

input {
  padding: 12px 16px !important;
  font-size: 20px !important;
  border-radius: 10px;
  border: 2px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.04);
  color: white;
}

input:focus {
  outline: none;
  border-color: var(--accent-3);
}

/* ===========================================
   HEADER
=========================================== */

.header {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  background: rgba(255,255,255,0.03);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.header .brand {
  font-weight: 900;
  font-size: 26px;
  color: white;
}

.header .controls {
  margin-left: auto;
  display: flex;
  gap: 16px;
  align-items: center;
  font-size: 20px;
}

/* ===========================================
   LOGIN PAGE
=========================================== */

.login-wrapper {
  text-align: center;
  margin-top: 100px;
}

.login-wrapper input {
  margin: 10px;
  width: 260px;
}

/* ===========================================
   PAGE LAYOUT
=========================================== */

.page-container {
  padding: 20px;
  max-width: 1500px;
  margin: 20px auto;
}

.grid {
  display: grid;
  grid-template-columns: 55% 45%;
  gap: 24px;
}

.grid-left, .grid-right {
  background: rgba(255,255,255,0.02);
  padding: 20px;
  border-radius: var(--radius);
}

/* ===========================================
   MAP WRAPPER + SEARCH CONTROL STYLING
=========================================== */

.map-wrapper {
  height: 320px;
  border: 2px solid rgba(255,255,255,0.06);
  overflow: hidden;
  border-radius: 14px;
  position: relative;
}

/* leaflet-geosearch search bar */
.leaflet-control .geosearch {
  box-shadow: 0 8px 20px rgba(0,0,0,0.18) !important;
  border-radius: 12px !important;
  overflow: hidden;
}

.leaflet-control .geosearch .geosearch-input {
  padding: 12px 16px !important;
  font-size: 18px !important;
  font-weight: 800 !important;
  color: #111 !important;
  background: white !important;
  border: none !important;
  width: 320px !important;
  max-width: calc(100vw - 60px);
}

.leaflet-control .geosearch .geosearch-input::placeholder {
  color: #444 !important;
  font-weight: 600 !important;
}

.leaflet-control .geosearch__results {
  background: white !important;
  color: #111 !important;
  border-radius: 10px !important;
  font-weight: 700;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}

.leaflet-popup-content,
.leaflet-tooltip {
  color: #111 !important;
  font-weight: 700;
}

/* GPS Pulse */
.leaflet-div-icon .pulse {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--accent-3);
  position: relative;
}
.leaflet-div-icon .pulse::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  animation: pulse 1.8s infinite ease-out;
  background: rgba(76,201,240,0.25);
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 0.9; }
  80% { transform: scale(2.6); opacity: 0; }
}

/* ===========================================
   DEVICE CARDS
=========================================== */

.device-list {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.device-card {
  background: rgba(255,255,255,0.03);
  padding: 20px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-left: 4px solid var(--accent-3);
}

.device-id {
  font-size: 26px !important;
  font-weight: 900;
  color: white;
}

.device-meta {
  font-size: 18px;
  color: var(--muted);
}

/* SENSOR READING BOXES */
.readings {
  display: flex;
  gap: 16px;
}

.reading {
  font-size: 26px !important;
  font-weight: 900;
  padding: 14px 20px;
  border-radius: 12px;
  min-width: 120px;
  text-align: center;
  color: #041024;
}

.reading.temp {
  background: linear-gradient(90deg, #ffd166, #ff7a59);
}

.reading.flame {
  background: linear-gradient(90deg, #ff9a9e, #ff4d6d);
  color: #2b0404;
}

.reading.batt {
  background: linear-gradient(90deg, #a8ff78, #4cd476);
  color: #07250e;
}

/* ===========================================
   CHARTS
=========================================== */

.charts-card {
  padding: 14px;
  border-radius: 14px;
}

.charts-card button {
  font-size: 18px !important;
  padding: 8px 18px !important;
}

/* ===========================================
   RESPONSIVE
=========================================== */

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .map-wrapper {
    height: 340px;
  }
  body {
    font-size: 18px !important;
  }
}
```

---

## 2) `src/App.jsx` — Router + top-level layout

```jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Dashboard from "./Dashboard";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import VerifyEmail from "./auth/VerifyEmail";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <div style={{ maxWidth: 1200, margin: "12px auto", padding: "0 12px" }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify" element={<VerifyEmail />} />

          {/* Protected dashboard — requires authenticated and email-verified user */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* simple 404 fallback */}
          <Route path="*" element={<div style={{ padding: 24 }}>Page not found.</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
```

---

## 3) `src/Charts.jsx` — Chart component (Chart.js + time scale)

> **Note:** ChartJS is registered in this file (TimeScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Title). Keep this file unchanged if your other code depends on that registration.

```jsx
import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS, TimeScale, LinearScale, PointElement,
  LineElement, Tooltip, Legend, Title
} from "chart.js";
import "chartjs-adapter-date-fns";

ChartJS.register(TimeScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Title);

export default function Charts({ readings = [] }) {
  const [showTemp, setShowTemp] = useState(true);
  const [showFlame, setShowFlame] = useState(true);
  const [showGas, setShowGas] = useState(true);

  if (readings.length === 0)
    return <div style={{ color: "#ccc", textAlign: "center" }}>No chart data yet</div>;

  const temps = readings.map(r => ({ x: r.ts, y: r.temp }));
  const flames = readings.map(r => ({ x: r.ts, y: r.flame }));
  const gas = readings.map(r => ({ x: r.ts, y: r.gas ?? 0 }));

  const data = {
    datasets: [
      showTemp && {
        label: "Temperature (°C)",
        data: temps,
        borderColor: "#ff7a59",
        backgroundColor: "#ff7a59",
      },
      showFlame && {
        label: "Flame (1/0)",
        data: flames,
        borderColor: "#ff4d6d",
        backgroundColor: "#ff4d6d"
      },
      showGas && {
        label: "Gas (MQ2)",
        data: gas,
        borderColor: "#4cc9f0",
        backgroundColor: "#4cc9f0"
      }
    ].filter(Boolean),
  };

  const options = {
    responsive: true,
    scales: {
      x: { type: "time" },
      y: { beginAtZero: true }
    },
    plugins: { legend: { labels: { color: "white" } } },
  };

  return (
    <div style={{ height: 380 }}>
      <div style={{ textAlign: "center", marginBottom: 12 }}>
        <button className="btn sm" onClick={() => setShowTemp(!showTemp)}>
          Temp
        </button>
        <button className="btn sm" onClick={() => setShowFlame(!showFlame)} style={{ marginLeft: 8 }}>
          Flame
        </button>
        <button className="btn sm" onClick={() => setShowGas(!showGas)} style={{ marginLeft: 8 }}>
          Gas
        </button>
      </div>

      <Line data={data} options={options} />
    </div>
  );
}
```

---

## 4) `src/components/DeviceCard.jsx` — Device card UI

```jsx
import React from "react";

export default function DeviceCard({ id, info = {}, onAction }) {
  // derive status
  const lastSeen = info.lastSeen || null;
  const now = Date.now();
  const secondsAgo = lastSeen ? Math.round((now - lastSeen) / 1000) : Infinity;

  let status = "offline";
  if (secondsAgo < 120) status = "online";
  else if (secondsAgo < 600) status = "weak";

  const statusColor = status === "online" ? "#33cc66" : status === "weak" ? "#ff9f1a" : "#e64980";

  return (
    <div className="device-card" style={{ position: "relative" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ width: 14, height: 14, borderRadius: 10, background: statusColor }} title={status} />
        <div>
          <div className="device-id">{id}</div>
          <div className="device-meta">{info.note ?? ""}</div>
          <div style={{ color: "#99a0b3", marginTop: 8 }}>
            Last seen: {info.lastSeen ? new Date(info.lastSeen).toLocaleString() : "never"}
            {typeof info.gpsAccuracy === "number" && info.gpsAccuracy > 0 ? (
              <div style={{ fontSize: 14, color: "#cfe7ff", marginTop: 6 }}>
                GPS accuracy: {Math.round(info.gpsAccuracy)} m
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginLeft: "auto" }}>
        <div className={`reading temp`} style={{ minWidth: 140 }}>
          🌡 {info.latest?.temp ?? "n/a"}°C
        </div>
        <div className={`reading flame`} style={{ minWidth: 120 }}>
          🔥 {info.latest?.flame ?? 0}
        </div>
        <div className={`reading batt`} style={{ minWidth: 120 }}>
          🔋 {info.battery ?? "n/a"}%
        </div>
      </div>

      {/* quick actions */}
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button className="btn sm btn-outline" onClick={() => onAction(id, "TEST_FLAME")}>Test flame</button>
        <button className="btn sm btn-outline" onClick={() => onAction(id, "TEST_GAS")}>Test MQ2</button>
        <button className="btn sm btn-outline" onClick={() => onAction(id, "TEST_BUZZER")}>Test buzzer</button>
        <button className="btn sm btn-outline" onClick={() => onAction(id, "RESET_DEVICE")}>Reset</button>
      </div>
    </div>
  );
}
```

---

## 5) `src/components/MapView.jsx` — Leaflet map with GeoSearch and pulsing user marker

```jsx
import React, { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  ZoomControl,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// leaflet-geosearch imports
import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";
import "leaflet-geosearch/dist/geosearch.css";

export default function MapView({ devices = {}, userLocation = null }) {
  // convert devices object to list with lat/lng
  const list = useMemo(() => {
    return Object.entries(devices || {})
      .map(([id, d]) => ({
        id,
        lat: (d && typeof d.lat === "number") ? d.lat : (d?.location?.lat ?? null),
        lng: (d && typeof d.lng === "number") ? d.lng : (d?.location?.lng ?? null),
        latest: d?.latest ?? {},
        device: d,
      }))
      .filter((x) => x.lat != null && x.lng != null);
  }, [devices]);

  // choose center: userLocation > first device > fallback Hyderabad
  const center = useMemo(() => {
    if (userLocation && typeof userLocation.lat === "number" && typeof userLocation.lng === "number") {
      return [userLocation.lat, userLocation.lng];
    }
    if (list.length) return [list[0].lat, list[0].lng];
    return [17.385044, 78.486671];
  }, [userLocation, list]);

  const positionsForBounds = useMemo(() => {
    const p = list.map((l) => [l.lat, l.lng]);
    if (userLocation && typeof userLocation.lat === "number" && typeof userLocation.lng === "number") {
      p.push([userLocation.lat, userLocation.lng]);
    }
    return p;
  }, [list, userLocation]);

  // DivIcon for pulsing user marker — CSS class .pulse must be present in App.css
  const userDivIcon = useMemo(() => {
    return new L.DivIcon({
      className: "leaflet-div-icon",
      html: `<div class="pulse"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });
  }, []);

  return (
    // use .map-wrapper so your CSS styling applies
    <div className="map-wrapper" style={{ width: "100%", height: 300 }}>
      <MapContainer
        center={center}
        zoom={13}
        style={{ width: "100%", height: "100%", borderRadius: 12 }}
        zoomControl={false}
        scrollWheelZoom={true}
      >
        <ZoomControl position="topright" />
        <SearchControl />
        {/* Light tileset (labels are dark/black) */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"
        />

        {list.map((dev) => (
          <Marker key={dev.id} position={[dev.lat, dev.lng]}>
            <Popup>
              <div style={{ minWidth: 200 }}>
                <strong style={{ color: "#111" }}>{dev.id}</strong>
                <div style={{ marginTop: 8 }}>
                  <div>Temp: <strong>{dev.latest?.temp ?? "n/a"} °C</strong></div>
                  <div>Flame: <strong>{dev.latest?.flame ?? 0}</strong></div>
                  <div>Battery: <strong>{dev.device?.battery ?? "n/a"}%</strong></div>
                  {dev.device?.note ? <div style={{ marginTop: 6, color: "#555" }}>{dev.device.note}</div> : null}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* status circle markers */}
        {list.map((dev) => (
          <CircleMarker
            key={`${dev.id}-cm`}
            center={[dev.lat, dev.lng]}
            radius={8}
            pathOptions={{
              color: dev.latest?.flame === 1 ? "#b30000" : dev.latest?.temp >= 80 ? "#ff7a00" : "#19a84b",
              fillColor: dev.latest?.flame === 1 ? "#b30000" : dev.latest?.temp >= 80 ? "#ff7a00" : "#19a84b",
              fillOpacity: 0.9,
              weight: 1,
            }}
          />
        ))}

        {/* pulsing user marker if available */}
        {userLocation && typeof userLocation.lat === "number" && typeof userLocation.lng === "number" && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={userDivIcon}>
            <Tooltip direction="top" offset={[0, -12]} opacity={1} permanent={false}>
              <div style={{ fontSize: 12, color: "#111", fontWeight: 700 }}>You are here</div>
            </Tooltip>
          </Marker>
        )}

        {positionsForBounds.length > 0 && <FitBounds positions={positionsForBounds} />}
      </MapContainer>
    </div>
  );
}

/* FitBounds component */
function FitBounds({ positions = [] }) {
  const map = useMap();
  useEffect(() => {
    if (!positions || positions.length === 0) return;
    try {
      if (positions.length === 1) {
        map.setView(positions[0], 13);
      } else {
        const bounds = L.latLngBounds(positions);
        map.fitBounds(bounds, { padding: [60, 60] });
      }
    } catch (e) {
      // ignore
    }
  }, [map, positions]);
  return null;
}

/* SearchControl component — adds a Leaflet GeoSearch search bar to the map */
function SearchControl() {
  const map = useMap();
  useEffect(() => {
    let control;
    try {
      const provider = new OpenStreetMapProvider();

      control = new GeoSearchControl({
        provider,
        style: "bar",
        autoComplete: true,
        autoCompleteDelay: 250,
        showMarker: true,
        showPopup: false,
        retainZoomLevel: false,
        maxMarkers: 1,
      });

      map.addControl(control);
    } catch (e) {
      console.error("SearchControl init failed:", e);
    }

    return () => {
      try {
        if (control) map.removeControl(control);
      } catch (e) {}
    };
  }, [map]);

  return null;
}
```

---

## Index file note (`src/index.js`)

Make sure you import the stylesheet at the top of `src/index.js`:

```js
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./App.css"; // <-- ensure your global styles are imported once here

createRoot(document.getElementById("root")).render(<App />);
```

---

## Quick integration & dependency checklist

* `react-leaflet`, `leaflet`, `leaflet-geosearch` installed and CSS imported (leaflet's CSS is already imported in `MapView.jsx`).
* `chart.js` and `react-chartjs-2` installed, plus `chartjs-adapter-date-fns` for time scale.
* Ensure `App.css` is imported once (preferably `src/index.js`).
* Keep `Charts.jsx`, `DeviceCard.jsx`, and `MapView.jsx` unchanged if other parts depend on their internal behaviour (ChartJS registration lives in `Charts.jsx`).

---

If you'd like, I can also:

* Produce a `src/index.js` full file if you want one.
* Combine the components into a single example `Dashboard.jsx` that wires devices state, readings, and actions for a working demo.
