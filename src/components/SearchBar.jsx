export default function SearchBar({ value, onChange, placeholder = 'Search...', buttonLabel, onSubmit }) {
  return (
    <form
      className="flex gap-2 w-full"
      onSubmit={(e) => {
        e.preventDefault();
        if (onSubmit) onSubmit(value);
      }}
    >
      <input
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full max-w-md bg-gray-900 text-white p-2 rounded border border-border focus:outline-none focus:ring-2 focus:ring-primary"
      />
      {onSubmit && (
        <button type="submit" className="px-3 py-2 rounded bg-primary text-black hover:bg-blue-400">
          {buttonLabel || 'Search'}
        </button>
      )}
    </form>
  );
}
