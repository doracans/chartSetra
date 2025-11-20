// pages/ChartSection.jsx
import React from "react";
import StatsCard from "../components/StatsCard";
import LineChartBox from "../components/LineChartBox";
import BarChartBox from "../components/BarChartBox";
import RadarChartBox from "../components/RadarChartBox";
import CalendarBox from "../components/CalendarBox";
import OpenPositionsBox from "../components/OpenPositionsBox";

export default function ChartSection() {
  return (
    <div className="w-full min-h-screen bg-[#F6F7FB] p-6 text-gray-900">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      {/* === TOP STATS CARDS === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

        {/* ICON TYPE */}
        <StatsCard
          title="Net P&L"
          value="$93,171.27"
          sub="+12.4%"
          type="icon"
        />

        {/* SEMI GAUGE */}
        <StatsCard
          title="Trade Win %"
          value="71.43%"
          sub="+4.1%"
          type="semi"
          percent={71}
          win={25}
          loss={10}
        />


        {/* FULL CIRCLE GAUGE */}
        <StatsCard
          title="Profit Factor"
          value="10.86"
          sub="+2.7%"
          type="circle"
          percent={90}
        />

        {/* BAR CHART */}
        <StatsCard
          title="Avg win/loss trade"
          value="4.34"
          sub="+3.1%"
          type="bar"
          win={4100}
          loss={-945}
        />
      </div>

      {/* === CHARTS ROW === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <RadarChartBox />
        <LineChartBox />
        <BarChartBox />
      </div>

      {/* === OPEN POSITIONS + CALENDAR === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1">
          <OpenPositionsBox />
        </div>

        <div className="lg:col-span-2">
          <CalendarBox />
        </div>
      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">
        © 2025 Dashboard — React + Tailwind + Recharts + FullCalendar
      </div>
    </div>
  );
}
