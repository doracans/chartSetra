export default function HorizontalWinLoss({ win, loss }) {
  const total = win + Math.abs(loss);
  const greenWidth = (win / total) * 100;
  const redWidth = (Math.abs(loss) / total) * 100;

  return (
    <div className="w-40">
      <div className="flex justify-between text-[11px]">
        <span className="text-green-500">${win}</span>
        <span className="text-red-500">-${Math.abs(loss)}</span>
      </div>

      <div className="w-full h-3 rounded-full bg-[#E5E7EB] mt-1 flex overflow-hidden">
        <div
          className="bg-green-400"
          style={{ width: `${greenWidth}%` }}
        ></div>
        <div
          className="bg-red-400"
          style={{ width: `${redWidth}%` }}
        ></div>
      </div>
    </div>
  );
}
