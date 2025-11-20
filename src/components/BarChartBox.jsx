import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// DATA
const data = [
  { name: "12/09/2022", value: 280 },
  { name: "12/10/2022", value: 35 },
  { name: "12/11/2022", value: 60 },
  { name: "12/12/2022", value: -150 },
  { name: "12/13/2022", value: 110 },
  { name: "12/14/2022", value: -90 },
  { name: "12/15/2022", value: 45 },
  { name: "12/16/2022", value: -120 },
  { name: "12/17/2022", value: 95 },
  { name: "12/18/2022", value: -80 },
];

// CUSTOM BAR (HIJAU / MERAH)
const CustomBar = (props) => {
  const { x, y, width, height, value } = props;
  const isPositive = value >= 0;

  return (
    <g>
      <rect
        x={x}
        y={isPositive ? y : y + height}
        width={width}
        height={Math.abs(height)}
        fill={isPositive ? "#4ade80" : "#ef4444"}
        rx={4}
        ry={4}
      />
    </g>
  );
};

export default function BarChartBox() {
  return (
    <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#E6E8EE] shadow-sm">

      {/* HEADER */}
      <h2 className="text-sm font-semibold flex items-center gap-1">
        Net Daily P&L
        <span className="text-gray-400 text-xs cursor-pointer">ⓘ</span>
      </h2>

      {/* GARIS HEADER */}
      <div className="w-full border-b border-[#E6E8EE] my-3"></div>

      {/* CHART */}
      <ResponsiveContainer width="100%" height={350}>
        <BarChart
          data={data}
          margin={{ top: 10, right: 25, left: 10, bottom: 5 }}
        >
          {/* GRID */}
          <CartesianGrid
            stroke="#E6E8EE"
            strokeDasharray="3 3"
            vertical={false}
          />

          {/* X-AXIS (TANGGAL LENGKAP) */}
          <XAxis
            dataKey="name"
            tick={{ fill: "#7E7E7E", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval={0}
            angle={0}
            dy={5}
          />

          {/* Y-AXIS (DOLLAR FORMAT) */}
          <YAxis
            tick={{ fill: "#7E7E7E", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) =>
              `$${value.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`
            }
            tickCount={12}  // Jarak antar angka lebih berdekatan
          />

          {/* TOOLTIP */}
          <Tooltip
            formatter={(value) =>
              `$${value.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`
            }
            labelFormatter={(label) => `Date: ${label}`}
            contentStyle={{
              background: "white",
              borderRadius: 10,
              border: "1px solid #E6E8EE",
              fontSize: 12,
              padding: "8px 12px",
            }}
          />

          {/* BARS */}
          <Bar dataKey="value" shape={<CustomBar />} barSize={20} />

        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
