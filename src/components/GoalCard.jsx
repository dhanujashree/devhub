export default function GoalCard({ goal, onToggle, onDelete }) {
  return (
    <div className="bg-card p-4 rounded-lg border border-border text-white">
      <div className="flex items-center justify-between gap-4">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={goal.completed}
            onChange={onToggle}
            className="w-5 h-5 rounded border border-border bg-gray-900"
          />
          <div>
            <div className={`font-semibold ${goal.completed ? 'line-through text-gray-400' : ''}`}>{goal.title}</div>
            <div className="text-sm text-gray-300">Deadline: {goal.deadline}</div>
          </div>
        </label>
        <button onClick={onDelete} className="px-3 py-2 rounded bg-red-600 text-sm">Delete</button>
      </div>
    </div>
  );
}
