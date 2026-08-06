import { useState } from 'react';
import useGithub from '../hooks/useGithub';
import RepoCard from '../components/RepoCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';

export default function Github(){
  const [search, setSearch] = useState('');
  const [username, setUsername] = useState('');
  const { user, repos, loading, error } = useGithub(username);

  function searchGithub() {
    const trimmed = search.trim();
    if (!trimmed) return;
    setUsername(trimmed);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <h1 className="text-2xl font-semibold">GitHub</h1>
        <div className="ml-auto w-full max-w-md">
          <SearchBar
            value={search}
            onChange={setSearch}
            onSubmit={searchGithub}
            buttonLabel="Search"
            placeholder="Enter GitHub username"
          />
        </div>
      </div>

      {loading && <Loader />}
      {error && <div className="text-red-400">{error}</div>}
      {!username && !loading && !error && (
        <div className="text-gray-400">Enter a GitHub username and click Search.</div>
      )}

      {user && (
        <div className="bg-card p-4 rounded border border-border text-white">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <img src={user.avatar_url} alt="avatar" className="w-16 h-16 rounded-full" />
            <div>
              <div className="font-semibold">{user.name || user.login}</div>
              <div className="text-sm text-gray-300">{user.bio}</div>
              <div className="text-sm text-gray-400">{user.followers} followers • {user.following} following • {user.public_repos} repos</div>
            </div>
          </div>
        </div>
      )}

      {username && !loading && !error && repos.length === 0 && (
        <div className="text-gray-300">No public repositories found for this user.</div>
      )}

      {repos.length > 0 && (
        <div className="grid gap-3">
          {repos.map((r) => <RepoCard key={r.id} repo={r} />)}
        </div>
      )}
    </div>
  )
}
