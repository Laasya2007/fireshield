// src/components/Timeline.jsx
import React from "react";

export default function Timeline({ events = [] }) {
  // events: [{ ts, text }]
  return (
    <div style={{ background: "rgba(255,255,255,0.02)", padding: 12, borderRadius: 10 }}>
      <h3 style={{ textAlign: "center" }}>Event Timeline</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {events.length === 0 ? (
          <div style={{ color: "#99a0b3", textAlign: "center" }}>No events yet</div>
        ) : (
          events.map((e, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ minWidth: 140, color: "#cfe7ff", fontWeight: 700 }}>
                {new Date(e.ts).toLocaleString()}
              </div>
              <div style={{ color: "#e8f6ff" }}>{e.text}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
