import { motion, AnimatePresence } from 'framer-motion';

/**
 * ObjectPopup
 * A floating glass "quick view" card anchored to the bottom-left of the
 * screen whenever a marker is selected on the 3D globe. Clicking
 * "Explore Full Story" hands off to the full-screen ObjectDetailsCard via
 * onOpenStory.
 */
export default function ObjectPopup({ object, onClose, onOpenStory }) {
  const accuracyLabel =
    object?.coordinateAccuracy === 'confirmed'
      ? { text: 'Confirmed location', color: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10' }
      : { text: 'Approximate location', color: 'text-amber-400 border-amber-400/40 bg-amber-400/10' };

  return (
    <AnimatePresence>
      {object && (
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="absolute bottom-6 left-4 z-[1000] w-[300px] rounded-xl overflow-hidden glass-panel-accent shadow-panel"
        >
          <div className="relative h-28 w-full bg-space-deep overflow-hidden">
            <img
              src={object.image}
              alt={object.name}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden w-full h-full items-center justify-center text-slate-500 text-xs absolute inset-0 bg-space-panel">
              Image unavailable
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-space-black/90 via-transparent to-transparent" />
            <span className={`absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full border ${accuracyLabel.color}`}>
              {accuracyLabel.text}
            </span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-2 left-2 w-6 h-6 rounded-full bg-black/50 text-white/80 hover:text-white flex items-center justify-center text-xs"
            >
              ✕
            </button>
          </div>

          <div className="p-3 space-y-1.5">
            <h3 className="font-display text-sm text-white leading-snug">{object.name}</h3>
            <p className="text-xs text-accent-cyan">{object.mission}</p>

            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px] text-slate-400 pt-1">
              <span>Planet: <span className="text-slate-200">{object.planet}</span></span>
              <span>Type: <span className="text-slate-200">{object.type}</span></span>
              <span>Arrived: <span className="text-slate-200">{object.arrivalDate}</span></span>
              <span className="truncate" title={`${object.latitude}, ${object.longitude}`}>
                Coords: <span className="text-slate-200">{object.latitude.toFixed(2)}, {object.longitude.toFixed(2)}</span>
              </span>
            </div>

            <button
              onClick={() => onOpenStory(object)}
              className="w-full mt-2 py-1.5 rounded-lg bg-gold/15 border border-gold/40 text-gold-light text-xs font-display tracking-wide hover:bg-gold/25 transition"
            >
              Explore Full Story →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
