import { useEffect, useState } from 'react';
import { skills as sampleSkills } from '../data/skills';

export default function Learning(){
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem('devhub_skills');
    if (raw) setSkills(JSON.parse(raw));
    else setSkills(sampleSkills);
  }, []);

  useEffect(() => {
    localStorage.setItem('devhub_skills', JSON.stringify(skills));
  }, [skills]);

  const [newSkill, setNewSkill] = useState('');
  const [newStatus, setNewStatus] = useState('Learning');

  function addSkill(e){
    e.preventDefault();
    if (!newSkill.trim()) return;
    const skill = { id: Date.now(), name: newSkill.trim(), status: newStatus };
    setSkills((current) => [skill, ...current]);
    setNewSkill('');
    setNewStatus('Learning');
  }

  function updateStatus(id, status){
    setSkills((s) => s.map(k => k.id === id ? { ...k, status } : k));
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 md:items-end">
        <div>
          <h1 className="text-2xl font-semibold">Learning</h1>
          <p className="text-gray-300 mt-2">Track skills and set their current status.</p>
        </div>
        <form onSubmit={addSkill} className="bg-card p-4 rounded-lg border border-border text-white">
          <div className="grid gap-3 md:grid-cols-3">
            <input
              value={newSkill}
              onChange={(e)=>setNewSkill(e.target.value)}
              className="w-full bg-gray-900 p-3 rounded border border-border"
              placeholder="New learning item"
            />
            <select
              value={newStatus}
              onChange={(e)=>setNewStatus(e.target.value)}
              className="w-full bg-gray-900 p-3 rounded border border-border"
            >
              <option>Learning</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
            <button type="submit" className="px-4 py-3 bg-primary text-black rounded">Add</button>
          </div>
        </form>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {skills.map((skill) => (
          <div key={skill.id} className="bg-card p-4 rounded-lg border border-border text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{skill.name}</div>
              </div>
              <div>
                <select value={skill.status} onChange={(e)=>updateStatus(skill.id, e.target.value)} className="bg-gray-900 text-white p-2 rounded border border-border">
                  <option>Learning</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
