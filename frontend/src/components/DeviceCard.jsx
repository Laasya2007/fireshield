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
<div style={{ display: