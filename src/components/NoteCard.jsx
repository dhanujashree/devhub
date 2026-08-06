export default function NoteCard({ note, onDelete }) {
  return (
    <div className="bg-card p-4 rounded-lg border border-border text-white relative">
      <div className="text-sm text-gray-300">{note.date}</div>
      <div className="mt-2">{note.text}</div>
      <button onClick={() => onDelete(note.id)} className="absolute top-2 right-2 text-red-400">Delete</button>
    </div>
  );
}
