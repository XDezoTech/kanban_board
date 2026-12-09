export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="task-search" className="sr-only">Search tasks</label>
      <input
        id="task-search"
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search tasks by title or description"
      />
      {value ? (
        <button type="button" className="search-bar__clear" onClick={() => onChange('')} aria-label="Clear search">×</button>
      ) : null}
    </div>
  );

  
}