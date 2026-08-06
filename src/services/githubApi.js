const BASE = 'https://api.github.com';

function parseError(res, fallback) {
  if (res.status === 403) return new Error('GitHub API rate limit exceeded. Try again later.');
  if (res.status === 404) return new Error('GitHub user not found.');
  return new Error(fallback);
}

export async function fetchUser(username) {
  const res = await fetch(`${BASE}/users/${username}`, {
    headers: {
      'Accept': 'application/vnd.github.v3+json',
    },
  });
  if (!res.ok) throw parseError(res, 'User not found');
  return res.json();
}

export async function fetchRepos(username) {
  const res = await fetch(`${BASE}/users/${username}/repos?per_page=10&sort=updated`, {
    headers: {
      'Accept': 'application/vnd.github.v3+json',
    },
  });
  if (!res.ok) throw parseError(res, 'Repos not found');
  return res.json();
}
