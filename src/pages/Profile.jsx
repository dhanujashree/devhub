import { useEffect, useState } from 'react';

export default function Profile(){
  const [name, setName] = useState('Your Name');
  const [title, setTitle] = useState('Full Stack Developer • Open to work');
  const [bio, setBio] = useState('Bio about you and links to portfolio, GitHub and LinkedIn.');
  const [github, setGithub] = useState('');
  const [portfolio, setPortfolio] = useState('');

  useEffect(() => {
    const raw = localStorage.getItem('devhub_profile');
    if (raw) {
      const profile = JSON.parse(raw);
      setName(profile.name || name);
      setTitle(profile.title || title);
      setBio(profile.bio || bio);
      setGithub(profile.github || '');
      setPortfolio(profile.portfolio || '');
    }
  }, []);

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('devhub_profile');
    if (raw) {
      const profile = JSON.parse(raw);
      setName(profile.name || name);
      setTitle(profile.title || title);
      setBio(profile.bio || bio);
      setGithub(profile.github || '');
      setPortfolio(profile.portfolio || '');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('devhub_profile', JSON.stringify({ name, title, bio, github, portfolio }));
  }, [name, title, bio, github, portfolio]);

  function saveProfile() {
    localStorage.setItem('devhub_profile', JSON.stringify({ name, title, bio, github, portfolio }));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  }

  const [savedProfile, setSavedProfile] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('devhub_profile');
    if (raw) setSavedProfile(JSON.parse(raw));
  }, []);

  useEffect(() => {
    const handler = () => {
      const raw = localStorage.getItem('devhub_profile');
      if (raw) setSavedProfile(JSON.parse(raw));
      else setSavedProfile(null);
    };
    window.addEventListener('devhub_profile_updated', handler);
    return () => window.removeEventListener('devhub_profile_updated', handler);
  }, []);

  // update savedProfile when saving
  const saveAndRefresh = () => {
    saveProfile();
    const raw = localStorage.getItem('devhub_profile');
    if (raw) setSavedProfile(JSON.parse(raw));
    try{ window.dispatchEvent(new CustomEvent('devhub_profile_updated')); }catch{}
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-gray-300 mt-2">Edit your profile and save it in local storage for quick access.</p>
      </div>

      <div className="bg-card p-6 rounded border border-border text-white max-w-2xl">
        <div className="grid gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-900 p-3 rounded border border-border"
              placeholder="Name"
            />
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-900 p-3 rounded border border-border"
              placeholder="Title"
            />
          </div>

          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            className="w-full bg-gray-900 p-3 rounded border border-border"
            placeholder="Bio"
          />

          <div className="grid md:grid-cols-2 gap-4">
            <input
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              className="w-full bg-gray-900 p-3 rounded border border-border"
              placeholder="GitHub profile URL"
            />
            <input
              value={portfolio}
              onChange={(e) => setPortfolio(e.target.value)}
              className="w-full bg-gray-900 p-3 rounded border border-border"
              placeholder="Portfolio URL"
            />
          </div>

          <div className="flex items-center gap-3">
            <button onClick={saveAndRefresh} className="px-4 py-2 rounded bg-primary text-black">Save profile</button>
            {saved && <span className="text-green-300">Saved!</span>}
          </div>
        </div>
      </div>

      {savedProfile && (
        <div>
          <h2 className="text-xl font-semibold mt-6">Saved Profile</h2>
          <div className="grid md:grid-cols-3 gap-4 mt-3">
            <div className="bg-card p-4 rounded border border-border text-white">
              <div className="font-bold text-lg">{savedProfile.name}</div>
              <div className="text-sm text-gray-300">{savedProfile.title}</div>
              <p className="mt-2 text-gray-300">{savedProfile.bio}</p>
              <div className="mt-3 flex gap-2">
                <a className="text-primary" href={savedProfile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="text-primary" href={savedProfile.portfolio} target="_blank" rel="noreferrer">Portfolio</a>
              </div>
              <div className="mt-3">
                <button onClick={() => {
                  setName(savedProfile.name || '');
                  setTitle(savedProfile.title || '');
                  setBio(savedProfile.bio || '');
                  setGithub(savedProfile.github || '');
                  setPortfolio(savedProfile.portfolio || '');
                }} className="px-3 py-2 bg-gray-700 rounded">Edit</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
