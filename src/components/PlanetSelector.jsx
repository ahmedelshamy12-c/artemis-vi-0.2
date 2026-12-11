import { motion } from 'framer-motion';
import { PLANETS } from '../data/missionData';

export default function PlanetSelector({ activePlanet, onSelect }) {
  const options = [
    { id: PLANETS.MOON, label: 'The Moon', emoji: '🌕' },
    { id: PLANETS.MARS, label: 'Mars', emoji: '🔴' },
  ];

  return (
    <div className="flex gap-1 p-1 rounded-xl glass-panel shadow-panel">
      {options.map((opt) => {
        const active = activePlanet === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => onSelect(opt.id)}
            className={`relative px-4 py-2 rounded-lg font-display text-xs sm:text-sm tracking-widest transition-colors duration-300 ${
              active ? 'text-space-black' : 'text-gold/80 hover:text-gold-light'
            }`}
          >
            {active && (
              <motion.div
                layoutId="planet-pill-3d"
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-gold to-gold-light shadow-glow-gold"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <span aria-hidden="true">{opt.emoji}</span>
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
