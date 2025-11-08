"use client";
import React from "react";


export default function ChartControls({
chartType,
setChartType,
threshold,
setThreshold,
}: {
chartType: string;
setChartType: (t: string) => void;
threshold: number;
setThreshold: (n: number) => void;
}) {
return (
<div className="flex items-center gap-4 mb-4">
<div className="flex gap-2">
<button onClick={() => setChartType("bar")} className={`px-3 py-1 rounded ${chartType === "bar" ? "bg-indigo-600 text-white" : "bg-white border"}`}>
Bar
</button>
<button onClick={() => setChartType("line")} className={`px-3 py-1 rounded ${chartType === "line" ? "bg-indigo-600 text-white" : "bg-white border"}`}>
Line
</button>
<button onClick={() => setChartType("pie")} className={`px-3 py-1 rounded ${chartType === "pie" ? "bg-indigo-600 text-white" : "bg-white border"}`}>
Pie
</button>
</div>


<div className="flex items-center gap-2">
<label className="text-sm">Min sales:</label>
<input type="number" value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="border px-2 py-1 rounded w-32" />
</div>
</div>
);
}