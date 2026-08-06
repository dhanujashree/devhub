export default function ProjectCard({ project, onEdit, onDelete, showActions = false }) {
  return (
    <div className="bg-card p-4 rounded-lg border border-border text-white">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="font-semibold">{project.name}</div>
          {project.status && (
            <div className="text-xs px-2 py-1 rounded bg-gray-700 text-white">{project.status}</div>
          )}
        </div>
        <div>
          <div className="text-sm text-gray-300">{project.desc}</div>
          <div className="mt-2 flex gap-2">
            {(project.tech || []).map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded bg-gray-700">{t}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="text-sm text-primary">GitHub</a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="text-sm text-primary">Live</a>
          )}
          {showActions && (
            <div className="flex gap-2">
              {onEdit && <button onClick={() => onEdit(project)} className="px-2 py-1 rounded bg-primary text-black">Edit</button>}
              {onDelete && <button onClick={() => onDelete(project.id)} className="px-2 py-1 rounded bg-red-600">Delete</button>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
