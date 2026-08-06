import SearchBar from './SearchBar';
import { useEffect, useState } from 'react';

export default function Navbar(){
  const [name, setName] = useState('DevHub');

  const loadProfileName = () => {
    const raw = localStorage.getItem('devhub_profile');
    if (raw) {
      try{
        const p = JSON.parse(raw);
        if (p.name) setName(p.name);
      } catch {}
    }
  };

  useEffect(() => {
    loadProfileName();
    const handler = () => loadProfileName();
    window.addEventListener('devhub_profile_updated', handler);
    return () => window.removeEventListener('devhub_profile_updated', handler);
  }, []);

  return (
    <div className="flex items-center gap-4">
      <div className="text-xl font-bold">DevHub</div>
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        <img src="https://avatars.githubusercontent.com/u/9919?s=64&v=4" alt="profile" className="w-9 h-9 rounded-full" />
        <div className="text-sm">{name}</div>
      </div>
    </div>
  )
}

