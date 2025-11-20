export default function SemiCircleGauge({ percent }) {
  const angle = (percent / 100) * 180;

  return (
    <div className="relative w-24 h-14 overflow-hidden">
      <svg className="w-full h-full">
        <path
          d="M10 90 A80 80 0 0 1 150 90"
          stroke="#E5E7EB"
          strokeWidth="12"
          fill="none"
        />
        <path
          d="M10 90 A80 80 0 0 1 150 90"
          stroke="#34D399"
          strokeWidth="12"
          fill="none"
          strokeDasharray="180"
          strokeDashoffset={180 - angle}
          strokeLinecap="round"
        />
      </svg>

      {/* LABELS */}
      <div className="absolute bottom-1 w-full flex justify-around text-[10px]">
        <span className="text-green-500 font-semibold">25</span>
        <span className="text-blue-400 font-semibold">0</span>
        <span className="text-red-400 font-semibold">10</span>
      </div>
    </div>
  );
}
