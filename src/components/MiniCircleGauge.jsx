// components/MiniCircleGauge.jsx
export default function MiniCircleGauge({ percent }) {
  return (
    <div className="relative w-10 h-10">
      <svg className="w-10 h-10 transform -rotate-90">
        <circle
          cx="20"
          cy="20"
          r="16"
          stroke="#E5E7EB"
          strokeWidth="4"
          fill="none"
        ></circle>

        <circle
          cx="20"
          cy="20"
          r="16"
          stroke="#34D399"
          strokeWidth="4"
          fill="none"
          strokeDasharray="100"
          strokeDashoffset={100 - percent}
          strokeLinecap="round"
        ></circle>
      </svg>
    </div>
  );
}
