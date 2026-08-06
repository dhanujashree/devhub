export default function ProgressCard({ title, percent }) {
  return (
    <div className="bg-card p-4 rounded-lg border border-border text-white">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-300">{title}</div>
          <div className="font-semibold">{percent}%</div>
        </div>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-2 mt-3 overflow-hidden">
        <div className="bg-primary h-2" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
