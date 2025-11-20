// components/CalendarBox.jsx
import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function CalendarBox() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [editorContent, setEditorContent] = useState("");

  const editor = useEditor({
    extensions: [StarterKit],
    content: editorContent,
    onUpdate: ({ editor }) => {
      setEditorContent(editor.getHTML());
    },
  });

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

    events.push({
      date: "2023-07-12",
      profit: 330,
      trades: 3,
    });

    return events;
  };

  const tradeEvents = generateDummyTrades();

  const handleEventClick = (clickInfo) => {
    const { profit, trades } = clickInfo.event.extendedProps;
    const date = new Date(clickInfo.event.start);

    setSelectedEvent({
      date: date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      profit,
      trades,
    });

    // Set initial editor content
    const initialContent = `<p>Successful trading day with ${trades} completed ${
      trades === 1 ? "transaction" : "transactions"
    }. Total profit reached $${profit.toLocaleString()}.</p>`;
    setEditorContent(initialContent);
    if (editor) {
      editor.commands.setContent(initialContent);
    }

    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedEvent(null);
    setEditorContent("");
    if (editor) {
      editor.commands.setContent("");
    }
  };

  const handleSave = () => {
    console.log("Saved content:", editorContent);
    alert("Notes berhasil disimpan!");
    closePopup();
  };

  const renderEventContent = (arg) => {
    const { profit, trades } = arg.event.extendedProps;
    const date = new Date(arg.event.start).getDate();

    return (
      <div
        className="
          w-full h-full
          bg-[#C5F0DC]
          border border-[#8EDAC1]
          rounded-[18px]
          flex flex-col p-2
        "
      >
        <div className="text-[12px] font-semibold text-gray-700 text-right">
          {date}
        </div>

        <div className="mt-auto text-[16px] font-semibold text-[#0E3026]">
          ${profit.toLocaleString()}
        </div>

        <div className="text-[11px] text-gray-600 -mt-1 mb-1">
          {trades} trades
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-[#E6E8EE] shadow-sm w-full h-[520px] flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <button className="px-3 py-1 text-xs font-semibold bg-[#F5F6FA] rounded-lg">
          TODAY
        </button>

        <h2 className="text-lg font-semibold">July 2023</h2>

        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border">
            &lt;
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border">
            &gt;
          </button>
        </div>
      </div>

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
          eventClick={handleEventClick}
          height="100%"
          fixedWeekCount={false}
        />
      </div>

      {/* Popup Modal */}
      {showPopup && selectedEvent && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={closePopup}
        >
          <div
            className="bg-white rounded-2xl p-6 w-[500px] max-h-[80vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Trade Details</h3>
              <button
                onClick={closePopup}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="border-b pb-3">
                <p className="text-sm text-gray-500 mb-1">Date</p>
                <p className="text-lg font-semibold text-gray-800">
                  {selectedEvent.date}
                </p>
              </div>

              <div className="border-b pb-3">
                <p className="text-sm text-gray-500 mb-1">Total Profit</p>
                <p className="text-2xl font-bold text-green-600">
                  ${selectedEvent.profit.toLocaleString()}
                </p>
              </div>

              <div className="border-b pb-3">
                <p className="text-sm text-gray-500 mb-1">Number of Trades</p>
                <p className="text-lg font-semibold text-gray-800">
                  {selectedEvent.trades}{" "}
                  {selectedEvent.trades === 1 ? "trade" : "trades"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Notes</p>

                {/* Rich Text Editor Toolbar */}
                {editor && (
                  <div className="border border-gray-300 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 border-b border-gray-300 p-2 flex gap-1 flex-wrap">
                      <button
                        onClick={() =>
                          editor.chain().focus().toggleBold().run()
                        }
                        className={`px-3 py-1 rounded hover:bg-gray-200 transition-colors font-bold ${
                          editor.isActive("bold") ? "bg-gray-300" : "bg-white"
                        }`}
                        type="button"
                      >
                        B
                      </button>
                      <button
                        onClick={() =>
                          editor.chain().focus().toggleItalic().run()
                        }
                        className={`px-3 py-1 rounded hover:bg-gray-200 transition-colors italic ${
                          editor.isActive("italic") ? "bg-gray-300" : "bg-white"
                        }`}
                        type="button"
                      >
                        I
                      </button>
                      <button
                        onClick={() =>
                          editor.chain().focus().toggleStrike().run()
                        }
                        className={`px-3 py-1 rounded hover:bg-gray-200 transition-colors line-through ${
                          editor.isActive("strike") ? "bg-gray-300" : "bg-white"
                        }`}
                        type="button"
                      >
                        S
                      </button>
                      <div className="w-px bg-gray-300 mx-1"></div>
                      <button
                        onClick={() =>
                          editor
                            .chain()
                            .focus()
                            .toggleHeading({ level: 1 })
                            .run()
                        }
                        className={`px-3 py-1 rounded hover:bg-gray-200 transition-colors font-bold ${
                          editor.isActive("heading", { level: 1 })
                            ? "bg-gray-300"
                            : "bg-white"
                        }`}
                        type="button"
                      >
                        H1
                      </button>
                      <button
                        onClick={() =>
                          editor
                            .chain()
                            .focus()
                            .toggleHeading({ level: 2 })
                            .run()
                        }
                        className={`px-3 py-1 rounded hover:bg-gray-200 transition-colors font-bold ${
                          editor.isActive("heading", { level: 2 })
                            ? "bg-gray-300"
                            : "bg-white"
                        }`}
                        type="button"
                      >
                        H2
                      </button>
                      <div className="w-px bg-gray-300 mx-1"></div>
                      <button
                        onClick={() =>
                          editor.chain().focus().toggleBulletList().run()
                        }
                        className={`px-3 py-1 rounded hover:bg-gray-200 transition-colors ${
                          editor.isActive("bulletList")
                            ? "bg-gray-300"
                            : "bg-white"
                        }`}
                        type="button"
                      >
                        • List
                      </button>
                      <button
                        onClick={() =>
                          editor.chain().focus().toggleOrderedList().run()
                        }
                        className={`px-3 py-1 rounded hover:bg-gray-200 transition-colors ${
                          editor.isActive("orderedList")
                            ? "bg-gray-300"
                            : "bg-white"
                        }`}
                        type="button"
                      >
                        1. List
                      </button>
                    </div>

                    {/* Editor Content */}
                    <div className="p-3 min-h-32 bg-white prose prose-sm max-w-none">
                      <EditorContent editor={editor} />
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                >
                  Simpan
                </button>
                <button
                  onClick={closePopup}
                  className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* REMOVE ALL BORDERS */
        .calendar-tradezilla .fc-scrollgrid,
        .calendar-tradezilla .fc-theme-standard td,
        .calendar-tradezilla .fc-theme-standard th {
          border: none !important;
        }

        /* EACH CELL */
        .calendar-tradezilla .fc-daygrid-day-frame {
          background: white;
          border-radius: 18px;
          border: 1px solid #E6E8EE;
          height: 115px !important;
          padding: 0 !important;
          position: relative !important;
          overflow: hidden !important;
        }

        /* REMOVE DEFAULT DATE */
        .calendar-tradezilla .fc-daygrid-day-number {
          display: none !important;
        }

        /* MAKE WRAPPERS FULL HEIGHT */
        .calendar-tradezilla .fc-daygrid-day-events {
          position: absolute !important;
          inset: 0 !important;
          height: 100% !important;
        }

        .calendar-tradezilla .fc-daygrid-event-harness {
          position: absolute !important;
          inset: 0 !important;
          height: 100% !important;
        }

        /* EVENT FULL BOX */
        .calendar-tradezilla .fc-daygrid-event {
          position: absolute !important;
          inset: 0 !important;
          height: 100% !important;
          width: 100% !important;
          padding: 0 !important;
          margin: 0 !important;
        }

        .calendar-tradezilla .fc-daygrid-event > div {
          height: 100% !important;
          width: 100% !important;
          border-radius: 18px !important;
        }

        /* Tiptap Editor Styles */
        .ProseMirror {
          outline: none;
        }

        .ProseMirror p {
          margin: 0.5rem 0;
        }

        .ProseMirror h1 {
          font-size: 1.5rem;
          font-weight: bold;
          margin: 1rem 0;
        }

        .ProseMirror h2 {
          font-size: 1.25rem;
          font-weight: bold;
          margin: 0.75rem 0;
        }

        .ProseMirror ul,
        .ProseMirror ol {
          padding-left: 1.5rem;
          margin: 0.5rem 0;
        }

        .ProseMirror li {
          margin: 0.25rem 0;
        }

        .ProseMirror strong {
          font-weight: bold;
        }

        .ProseMirror em {
          font-style: italic;
        }

        .ProseMirror s {
          text-decoration: line-through;
        }
      `}</style>
    </div>
  );
}
