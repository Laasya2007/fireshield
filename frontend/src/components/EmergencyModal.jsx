// src/components/EmergencyModal.jsx
import React from "react";

export default function EmergencyModal({ alarm, onClose }) {
  if (!alarm) return null;
  return (
    <div style={{ position: "fixed", left: 10, right: 10, bottom: 10, zIndex: 1050 }}>
      <div className="card p-3 border-danger">
        <h4 className="text-danger">EMERGENCY</h4>
        <p>Device: <strong>{alarm.deviceId}</strong></p>
        <p>Temp: <strong>{alarm.temp}</strong> °C</p>
        <p>Flame detected: <strong>{alarm.flame}</strong></p>
        <p><small>{new Date(alarm.ts).toLocaleString()}</small></p>
        <div>
          <button className="btn btn-danger me-2">Call Emergency Contact</button>
          <button className="btn btn-warning me-2">Send SMS (via Cloud Fn)</button>
          <button className="btn btn-secondary" onClick={onClose}>Dismiss</button>
        </div>
      </div>
    </div>
  );
}
