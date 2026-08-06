export default function RepoCard({ repo }) {
  return (
    <div className="bg-card p-4 rounded-lg border border-border text-white">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          {repo.html_url ? (
            <a href={repo.html_url} target="_blank" rel="noreferrer" className="font-semibold text-primary">{repo.name}</a>
          ) : (
            <div className="font-semibold">{repo.name}</div>
          )}
          <div className="text-sm text-gray-300">{repo.description || 'No description available.'}</div>
        </div>
        <div className="text-sm text-gray-300 flex flex-wrap gap-3">
          {repo.language && <div>{repo.language}</div>}
          {repo.stargazers_count != null && <div>★ {repo.stargazers_count}</div>}
          {repo.forks_count != null && <div>🍴 {repo.forks_count}</div>}
        </div>
      </div>
    </div>
  );
}
