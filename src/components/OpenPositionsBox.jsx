import React, { useState } from "react";

const openPositions = [
  { date: "11/10/2023", symbol: "MRD", pnl: 21.21 },
  { date: "11/12/2023", symbol: "MRD", pnl: -136.21 },
  { date: "11/13/2023", symbol: "MRD", pnl: 134.21 },
  { date: "11/13/2023", symbol: "MRD", pnl: -823.21 },
  { date: "11/14/2023", symbol: "MRD", pnl: 77.33 },
  { date: "11/15/2023", symbol: "MRD", pnl: -33.22 },
  { date: "11/16/2023", symbol: "MRD", pnl: 99.11 },
  { date: "11/17/2023", symbol: "MRD", pnl: -66.11 },
];

const recentTrades = [
  { date: "08/02/2023", symbol: "SPY", pnl: 412.8 },
  { date: "08/02/2023", symbol: "SPY", pnl: -4956.97 },
  { date: "08/02/2023", symbol: "SPY", pnl: 67.75 },
  { date: "08/02/2023", symbol: "SPY", pnl: -332.33 },
  { date: "08/02/2023", symbol: "SPY", pnl: -432.28 },
  { date: "08/03/2023", symbol: "SPY", pnl: 89.28 },
  { date: "08/03/2023", symbol: "SPY", pnl: -122.21 },
  { date: "08/03/2023", symbol: "SPY", pnl: -122.21 },
  { date: "08/03/2023", symbol: "SPY", pnl: -122.21 },
];

export default function OpenPositionsBox() {
  const [activeTab, setActiveTab] = useState("open");

  const tableData = activeTab === "open" ? openPositions : recentTrades;

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E6E8EE] shadow-sm w-full 
                    h-[500px] flex flex-col">

      {/* ---------------- TAB HEADER ---------------- */}
      <div className="flex gap-8 items-center border-b border-[#E6E8EE]">
        <button
          onClick={() => setActiveTab("open")}
          className={`pb-3 text-sm font-semibold tracking-wide ${
            activeTab === "open"
              ? "text-[#1E1E1E] border-b-2 border-[#6A5AE0]"
              : "text-gray-400"
          }`}
        >
          OPEN POSITIONS
        </button>

        <button
          onClick={() => setActiveTab("recent")}
          className={`pb-3 text-sm font-semibold tracking-wide ${
            activeTab === "recent"
              ? "text-[#1E1E1E] border-b-2 border-[#6A5AE0]"
              : "text-gray-400"
          }`}
        >
          RECENT TRADES
        </button>
      </div>

      {/* ---------------- TABLE HEADER ---------------- */}
      <div className="grid grid-cols-3 text-xs font-semibold text-gray-600 mt-3 
                      bg-[#F5F6FA] py-3 px-3 rounded-lg">
        <span>{activeTab === "open" ? "Open Date" : "Close Date"}</span>

        {/* CENTER SYMBOL COLUMN */}
        <span className="text-center">Symbol</span>

        <span className="text-right">Net P&L</span>
      </div>

      {/* ---------------- TABLE BODY (SCROLLABLE) ---------------- */}
      <div className="mt-1 overflow-y-auto pr-2 flex-1">
        {tableData.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-3 px-3 py-3 text-sm border-b border-[#F1F2F6]
                       hover:bg-[#F9FAFB] transition"
          >
            <span>{row.date}</span>

            {/* SYMBOL PROPER CENTER */}
            <span className="font-medium text-center">{row.symbol}</span>

            <span
              className={`text-right font-semibold ${
                row.pnl >= 0 ? "text-[#22C55E]" : "text-[#EF4444]"
              }`}
            >
              {row.pnl >= 0
                ? "$" + row.pnl.toLocaleString()
                : "-$" + Math.abs(row.pnl).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
