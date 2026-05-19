// src/components/MapView.jsx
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

/**
 * MapView
 * Props:
 *   - devices: object map of deviceId => deviceObj (must include lat, lng, latest)
 *   - userLocation: optional { lat, lng }
 */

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
