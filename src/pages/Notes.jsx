import { useEffect, useState } from 'react';
import NoteCard from '../components/NoteCard';

export default function Notes(){
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');

  useEffect(()=>{
    const raw = localStorage.getItem('devhub_notes');
    if(raw) setNotes(JSON.parse(raw));
  },[]);

  useEffect(()=>{
    localStorage.setItem('devhub_notes', JSON.stringify(notes));
  },[notes]);

  function add(){
    if(!text.trim()) return;
    const n = { id: Date.now(), text: text.trim(), date: new Date().toLocaleDateString() };
    setNotes(s=>[n, ...s]);
    setText('');
  }

  function remove(id){
    setNotes(s=>s.filter(x=>x.id!==id));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-semibold">Quick Notes</h1>
        <div className="ml-auto flex gap-2">
          <input value={text} onChange={(e)=>setText(e.target.value)} className="bg-gray-900 p-2 rounded w-72" placeholder="Write a note..." />
          <button onClick={add} className="px-3 py-1 bg-primary text-black rounded">Add</button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {notes.map(n=> <NoteCard key={n.id} note={n} onDelete={remove} />)}
      </div>
    </div>
  )
}
