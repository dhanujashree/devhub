import { useEffect, useState } from 'react';
import { fetchUser, fetchRepos } from '../services/githubApi';

export default function useGithub(username) {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) {
      setUser(null);
      setRepos([]);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    async function loadGithub() {
      try {
        const [userData, reposData] = await Promise.all([fetchUser(username), fetchRepos(username)]);
        if (!cancelled) {
          setUser(userData);
          setRepos(reposData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'GitHub request failed');
          setUser(null);
          setRepos([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadGithub();

    return () => {
      cancelled = true;
    };
  }, [username]);

  return { user, repos, loading, error };
}
