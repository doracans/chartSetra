import React from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

const data = [
  { subject: "Win %", value: 80 },
  { subject: "Avg win/loss", value: 90 },
  { subject: "Profit factor", value: 70 },
];

export default function RadarChartBox() {
  return (
    <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E6E8EE] shadow-sm">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#E6E8EE]">
        <div className="flex items-center gap-2">
          <h2 className="text-[16px] font-semibold text-[#1E1E1E]">Setra Score</h2>
          <span className="text-gray-400 text-xs cursor-pointer">ⓘ</span>
        </div>

        <span className="text-[10px] bg-yellow-200 text-yellow-700 px-2 py-[2px] rounded-full font-semibold tracking-wide">
          BETA
        </span>
      </div>

      {/* RADAR CHART */}
   {/* RADAR CHART */}
<div className="w-full h-[380px] flex items-center justify-center">
  <ResponsiveContainer width="100%" height="100%">
    <RadarChart 
      data={data}
      outerRadius="95%"         // <-- BESARIN RADAR SAMPAI MENTOK
      margin={{ top: 25, right: 40, bottom: 25, left: 40 }}   // <-- BIAR LABEL TIDAK KEPOTONG
    >
      <PolarGrid
        gridType="polygon"
        stroke="#D8DAE5"
        strokeOpacity={1}
      />

      <PolarAngleAxis
        dataKey="subject"
        tick={{
          fill: "#7D8290",
          fontSize: 14,          // <-- LABEL LEBIH BESAR
          dy: 4,                 // <-- POSISI LEBIH TURUN
        }}
      />

      <Radar
        name="Score"
        dataKey="value"
        stroke="#5A56E9"
        strokeWidth={2.5}        // <-- GARIS LEBIH TEBAL
        fill="#5A56E9"
        fillOpacity={0.30}       // <-- OPACITY MIRIP ASLI
        dot={{
          r: 6,                  // <-- TITIK BESAR MIRIP TRADEZILLA
          fill: "#5A56E9",
          stroke: "#FFFFFF",
          strokeWidth: 2,
        }}
      />
    </RadarChart>
  </ResponsiveContainer>
</div>


      {/* SCORE TEXT */}
      <div className="text-center mt-[-50px] text-[16px] ">
        Your Setra Score:{" "}
        <span className="font-semibold text-green-500 text-[25px]">100.0</span>
      </div>
    </div>
  );
}
