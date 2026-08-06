import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { projects as sample } from "../data/projects";
import SearchBar from "../components/SearchBar";

export default function Projects(){
  const [projects, setProjects] = useState([]);
  const [query, setQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editTech, setEditTech] = useState('React');

  useEffect(()=>{
    const raw = localStorage.getItem('devhub_projects');
    if(raw) setProjects(JSON.parse(raw));
    else setProjects(sample);
  },[]);

  useEffect(()=>{
    localStorage.setItem('devhub_projects', JSON.stringify(projects));
  },[projects]);

  useEffect(() => {
    // notify other parts of the app that projects changed
    try{
      window.dispatchEvent(new CustomEvent('devhub_projects_updated', { detail: projects }));
    } catch {}
  }, [projects]);

  function addProject(){
    const id = Date.now();
    const p = { id, name: 'New Project', desc: 'Description', tech: ['React'], github: '', demo: '', status: 'Idea' };
    setProjects((s)=>[p, ...s]);
    setEditingId(id);
    setEditName(p.name);
    setEditDesc(p.desc);
    setEditStatus(p.status);
    setEditTech(p.tech.join(', '));
  }

  function deleteProject(id){
    setProjects((s)=>s.filter(x=>x.id!==id));
    if (editingId === id) setEditingId(null);
  }

  function startEdit(project){
    setEditingId(project.id);
    setEditName(project.name);
    setEditDesc(project.desc);
    setEditStatus(project.status || 'Idea');
    setEditTech((project.tech || []).join(', '));
  }

  function saveEdit(){
    setProjects((s)=>s.map(x=> x.id===editingId ? { ...x, name: editName, desc: editDesc, status: editStatus, tech: editTech.split(',').map((t) => t.trim()).filter(Boolean) } : x));
    setEditingId(null);
  }

  const [editStatus, setEditStatus] = useState('Idea');

  const filtered = projects.filter(p=> p.name.toLowerCase().includes(query.toLowerCase()) || p.desc.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <h1 className="text-2xl font-semibold">Projects</h1>
        <div className="ml-auto flex flex-col gap-2 md:flex-row md:items-center">
          <SearchBar value={query} onChange={setQuery} placeholder="Search projects..." />
          <button onClick={addProject} className="px-3 py-2 bg-primary text-black rounded">Add</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(p=> (
          <div key={p.id}>
            <ProjectCard
              project={p}
              showActions={true}
              onDelete={deleteProject}
              onEdit={() => startEdit(p)}
            />
            {editingId === p.id && (
              <div className="bg-card p-4 rounded border border-border text-white mt-2">
                <div className="space-y-3">
                  <input
                    value={editName}
                    onChange={(e)=>setEditName(e.target.value)}
                    className="w-full bg-gray-900 p-2 rounded border border-border"
                    placeholder="Project name"
                  />
                  <div>
                    <label className="text-sm text-gray-300">Status</label>
                    <select value={editStatus} onChange={(e)=>setEditStatus(e.target.value)} className="w-full bg-gray-900 p-2 rounded border border-border mt-1">
                      <option>Idea</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                      <option>Live</option>
                    </select>
                  </div>
                  <textarea
                    value={editDesc}
                    onChange={(e)=>setEditDesc(e.target.value)}
                    className="w-full bg-gray-900 p-2 rounded border border-border"
                    rows={3}
                    placeholder="Project description"
                  />
                  <div>
                    <label className="text-sm text-gray-300">Languages/Tech</label>
                    <input
                      value={editTech}
                      onChange={(e)=>setEditTech(e.target.value)}
                      className="w-full bg-gray-900 p-2 rounded border border-border mt-1"
                      placeholder="React, Vite, Tailwind"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={saveEdit} className="px-3 py-2 bg-primary text-black rounded">Save</button>
                    <button onClick={()=>setEditingId(null)} className="px-3 py-2 bg-gray-700 rounded">Cancel</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
