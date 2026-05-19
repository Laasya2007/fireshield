import React, { useState } from "react";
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