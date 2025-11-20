import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "12/15", value: 200 },
  { name: "12/16", value: -50 },
  { name: "12/17", value: -180 },
  { name: "12/18", value: 80 },
  { name: "12/19", value: 150 },
];

export default function LineChartBox() {
  return (
    <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#E6E8EE] shadow-sm">

      {/* HEADER */}
      <h2 className="text-sm font-semibold flex items-center gap-1">
        Daily Net Cumulative P&L
        <span className="text-gray-400 text-xs cursor-pointer">ⓘ</span>
      </h2>

      {/* GARIS DI BAWAH JUDUL */}
      <div className="w-full border-b border-[#E6E8EE] my-3"></div>

      <ResponsiveContainer width="100%" height={360}>
        <AreaChart
          data={data}
          margin={{ top: 40, right: 25, left: 0, bottom: 0 }}   // <-- GESER KIRI + TURUNKAN
        >

          {/* GRID */}
          <CartesianGrid
            stroke="#E5E7EB"
            strokeDasharray="3 3"
            vertical={false}
          />

          {/* X-AXIS */}
          <XAxis
            dataKey="name"
            tick={{ fill: "#A0A4B0", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />

          {/* Y-AXIS */}
          <YAxis
            tick={{ fill: "#A0A4B0", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            domain={[-250, 250]}
          />

          {/* TOOLTIP */}
          <Tooltip
            contentStyle={{
              background: "white",
              borderRadius: 12,
              border: "1px solid #E6E8EE",
              fontSize: 12,
              padding: "8px 12px",
            }}
          />

          {/* GRADIENT SPLIT */}
          <defs>
            <linearGradient id="profitLoss" x1="0" y1="0" x2="0" y2="1">
              <stop offset="50%" stopColor="#4ade80" stopOpacity={0.28} />
              <stop offset="50%" stopColor="#ef4444" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#ef4444" stopOpacity={0.12} />
            </linearGradient>

            {/* EXTEND AREA BOTTOM */}
            <linearGradient id="toBottom" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.7)" />
            </linearGradient>
          </defs>

          {/* MAIN ZIGZAG AREA */}
          <Area
            type="linear"
            dataKey="value"
            stroke="#5A56E9"
            strokeWidth={3}
            fill="url(#profitLoss)"
            connectNulls
            dot={{ r: 4, fill: "#fff", stroke: "#5A56E9", strokeWidth: 2 }}
            activeDot={{ r: 6 }}
          />

          {/* EXTEND FILL TO BOTTOM */}
          <Area
            type="linear"
            dataKey="value"
            strokeOpacity={0}
            fill="url(#toBottom)"
            fillOpacity={0.7}
            isAnimationActive={false}
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
