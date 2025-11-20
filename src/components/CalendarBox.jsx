// components/CalendarBox.jsx
import React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";

export default function CalendarBox() {
  // ============ AUTO DUMMY TRADES ============
  const generateDummyTrades = () => {
    const events = [];

    for (let i = 1; i <= 31; i++) {
      if (Math.random() < 0.4) {
        const profit = Math.floor(Math.random() * 2000) + 100;
        const trades = Math.floor(Math.random() * 5) + 1;

        events.push({
          date: `2023-07-${String(i).padStart(2, "0")}`,
          profit,
          trades,
        });
      }
    }

    // contoh fix tgl 12 = muncul selalu
    events.push({
      date: "2023-07-12",
      profit: 330,
      trades: 3,
    });

    return events;
  };

  const tradeEvents = generateDummyTrades();

  // ============ EVENT RENDER (HIJAU PENUH) ============
  const renderEventContent = (arg) => {
    const { profit, trades } = arg.event.extendedProps;
    const date = new Date(arg.event.start).getDate();

    return (
      <div
        className="
          w-full h-full
          bg-[#D5F3EA] border border-[#8EDAC1]
          rounded-[18px]
          px-2 py-1 flex flex-col
        "
      >
        {/* tanggal kanan atas */}
        <div className="text-[12px] font-semibold text-gray-700 text-right">
          {date}
        </div>

        {/* jumlah profit */}
        <div className="mt-auto text-[16px] font-semibold text-[#0E3026]">
          ${profit.toLocaleString()}
        </div>

        {/* jumlah trades */}
        <div className="text-[11px] text-gray-600 -mt-1 mb-1">
          {trades} trades
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E6E8EE] shadow-sm w-full h-[520px] flex flex-col">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-3">
        <button className="px-3 py-1 text-xs font-semibold bg-[#F5F6FA] rounded-lg">
          TODAY
        </button>

        <h2 className="text-lg font-semibold">July 2023</h2>

        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border">&lt;</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border">&gt;</button>
        </div>
      </div>

      {/* CALENDAR */}
      <div className="flex-1 overflow-y-auto calendar-tradezilla">
        <FullCalendar
          plugins={[dayGridPlugin]}
          initialView="dayGridMonth"
          initialDate="2023-07-01"
          headerToolbar={false}
          events={tradeEvents.map((t) => ({
            title: "",
            start: t.date,
            extendedProps: t,
          }))}
          eventContent={renderEventContent}
          height="100%"
          fixedWeekCount={false}
        />
      </div>

      {/* CSS FULL OVERRIDE */}
      <style>{`
        .calendar-tradezilla .fc-scrollgrid,
        .calendar-tradezilla .fc-theme-standard td,
        .calendar-tradezilla .fc-theme-standard th {
          border: none !important;
        }

        .calendar-tradezilla .fc-daygrid-day-frame {
          background: white;
          border-radius: 18px;
          border: 1px solid #E6E8EE;
          height: 115px !important;
          padding: 0 !important;
          overflow: hidden;
        }

        /* default tanggal hidden kalau ada event */
        .calendar-tradezilla .fc-daygrid-day-number {
          display: none !important;
        }

        /* event harus memenuhi cell */
        .calendar-tradezilla .fc-daygrid-event {
          position: absolute !important;
          inset: 0 !important;
          padding: 0 !important;
          margin: 0 !important;
          height: 100% !important;
        }

        .calendar-tradezilla .fc-daygrid-event > div {
          height: 100% !important;
          border-radius: 18px !important;
        }
      `}</style>
    </div>
  );
}
