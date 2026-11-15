import { motion, AnimatePresence } from 'framer-motion';

export default function FilterPanel({
  isOpen,
  onToggle,
  typeFilter,
  onTypeFilterChange,
  missionFilter,
  onMissionFilterChange,
  typeOptions,
  missionOptions,
  onShowAll,
  resultCount,
}) {
  const selectClass =
    'w-full bg-space-panel/70 border border-space-border rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/50 transition';

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 px-4 py-2 rounded-lg glass-panel text-sm font-display tracking-wide text-gold/90 hover:text-gold-light transition shadow-panel"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
        Filters
        <span className="text-xs text-accent-cyan">({resultCount})</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-2 w-72 p-4 rounded-xl glass-panel shadow-panel z-[1200] space-y-3"
          >
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">
                Equipment Type
              </label>
              <select
                value={typeFilter}
                onChange={(e) => onTypeFilterChange(e.target.value)}
                className={selectClass}
              >
                <option value="all">All Types</option>
                {typeOptions.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">
                Mission
              </label>
              <select
                value={missionFilter}
                onChange={(e) => onMissionFilterChange(e.target.value)}
                className={selectClass}
              >
                <option value="all">All Missions</option>
                {missionOptions.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <button
              onClick={onShowAll}
              className="w-full mt-1 py-2 rounded-lg bg-gold/15 border border-gold/40 text-gold-light text-sm font-display tracking-wide hover:bg-gold/25 transition"
            >
              Show All Objects
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
