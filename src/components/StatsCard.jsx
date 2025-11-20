// components/StatsCard.jsx
import { FiInfo } from "react-icons/fi";
import { BsGrid1X2Fill } from "react-icons/bs"; // ICON MIRIP TRADEZILLA

export default function StatsCard({
  title,
  value,
  sub,
  type = "icon", // icon | semi | circle | bar
  percent = 0,
  win = 0,
  loss = 0,
}) {
  const total = win + Math.abs(loss);
  const winPercent = (win / total) * 100;
  const lossPercent = (Math.abs(loss) / total) * 100;

  return (
    <div
      className="
        bg-white rounded-xl 
        px-6 py-5
        flex justify-between items-center 
        border border-[#E8EAEE] shadow-sm
        h-[150px]
      "
    >
      {/* LEFT SECTION */}
      <div>
        <div className="flex items-center gap-1">
          <p className="text-[13px] text-gray-500 font-medium">{title}</p>
          <FiInfo className="text-gray-400 text-xs" />
        </div>

        <p className="text-[24px] font-semibold text-[#12A38B] mt-1">
          {value}
        </p>

        <p className="text-[12px] text-green-500 mt-1">{sub}</p>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center">

        {/* ===============================
            TYPE: ICON (TradeZilla Style)
        =============================== */}
        {type === "icon" && (
          <div
            className="
              w-[44px] h-[44px]
              rounded-xl
              bg-[#F3ECFF]
              flex items-center justify-center
              shadow-sm border border-[#E6D8FF]
              mr-2
            "
          >
            <BsGrid1X2Fill className="text-[#8459FF] text-[22px]" />
          </div>
        )}

        {/* ===============================
            TYPE: BIG CIRCLE GAUGE
        =============================== */}
        {type === "circle" && (
          <div className="relative w-20 h-20">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke="#fc4f4fff"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="40"
                cy="40"
                r="32"
                stroke="#34D399"
                strokeWidth="6"
                fill="none"
                strokeDasharray="200"
                strokeDashoffset={200 - (percent / 100) * 200}
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}

        {/* ===============================
            TYPE: SEMI GAUGE
        =============================== */}
        {type === "semi" && (
          <div className="flex flex-col items-center">
            <svg width="140" height="70" viewBox="0 0 140 70">
              <path
                d="M 10 70 A 60 60 0 0 1 130 70"
                fill="none"
                stroke="#fc4f4fff"
                strokeWidth="10"
                strokeLinecap="round"
              />

              <path
                d="M 10 70 A 60 60 0 0 1 130 70"
                fill="none"
                stroke="#34D399"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="180"
                strokeDashoffset={180 - (percent / 100) * 180}
              />
            </svg>

            <div className="flex items-center gap-4 mt-1 text-[11px] font-medium">
              <span className="px-2 py-[2px] rounded-full bg-green-100 text-green-600">
                {win}
              </span>
              <span className="px-2 py-[2px] rounded-full bg-blue-100 text-blue-600">
                0
              </span>
              <span className="px-2 py-[2px] rounded-full bg-red-100 text-red-500">
                {loss}
              </span>
            </div>
          </div>
        )}

        {/* ===============================
            TYPE: WIN/LOSS BAR
        =============================== */}
        {type === "bar" && (
          <div className="w-40">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-green-600 font-medium">${win}</span>
              <span className="text-red-500 font-medium">-${Math.abs(loss)}</span>
            </div>

            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden flex">
              <div
                className="bg-green-400 h-2"
                style={{ width: `${winPercent}%` }}
              ></div>
              <div
                className="bg-red-400 h-2"
                style={{ width: `${lossPercent}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
