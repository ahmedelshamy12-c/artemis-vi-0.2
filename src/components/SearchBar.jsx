/**
 * SearchBar
 * Free-text search across equipment name / mission name.
 */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/70"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z"
        />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search equipment or mission…"
        className="w-full pl-9 pr-8 py-2 rounded-lg bg-space-panel/60 border border-space-border text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/50 transition"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 transition"
        >
          ✕
        </button>
      )}
    </div>
  );
}
