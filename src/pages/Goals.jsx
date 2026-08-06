import { useEffect, useState } from 'react';
import { goals as sampleGoals } from '../data/goals';
import GoalCard from '../components/GoalCard';

export default function Goals(){
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem('devhub_goals');
    if (raw) setGoals(JSON.parse(raw));
    else setGoals(sampleGoals);
  }, []);

  useEffect(() => {
    localStorage.setItem('devhub_goals', JSON.stringify(goals));
  }, [goals]);

  const [newGoal, setNewGoal] = useState('');
  const [newDeadline, setNewDeadline] = useState('');

  function addGoal(e){
    e.preventDefault();
    if (!newGoal.trim()) return;
    const goal = { id: Date.now(), title: newGoal.trim(), deadline: newDeadline || new Date().toISOString().slice(0,10), completed: false };
    setGoals((current) => [goal, ...current]);
    setNewGoal('');
    setNewDeadline('');
  }

  function toggleGoal(id) {
    setGoals((current) => current.map((goal) => goal.id === id ? { ...goal, completed: !goal.completed } : goal));
  }

  function deleteGoal(id) {
    setGoals((current) => current.filter((goal) => goal.id !== id));
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 md:items-end">
        <div>
          <h1 className="text-2xl font-semibold">Goals</h1>
          <p className="text-gray-300 mt-2">Mark goals complete or delete goals directly from the list.</p>
        </div>
        <form onSubmit={addGoal} className="bg-card p-4 rounded-lg border border-border text-white">
          <div className="grid gap-3 md:grid-cols-3">
            <input
              value={newGoal}
              onChange={(e)=>setNewGoal(e.target.value)}
              className="w-full bg-gray-900 p-3 rounded border border-border"
              placeholder="New goal"
            />
            <input
              type="date"
              value={newDeadline}
              onChange={(e)=>setNewDeadline(e.target.value)}
              className="w-full bg-gray-900 p-3 rounded border border-border"
            />
            <button type="submit" className="px-4 py-3 bg-primary text-black rounded">Add</button>
          </div>
        </form>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            goal={goal}
            onToggle={() => toggleGoal(goal.id)}
            onDelete={() => deleteGoal(goal.id)}
          />
        ))}
      </div>
    </div>
  )
}
