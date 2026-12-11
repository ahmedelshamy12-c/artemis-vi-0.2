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
          role="region"
          aria-label={`${object.name} details`}
          className="!absolute top-4 right-4 z-[1050] flex max-h-[calc(100%-2rem)] w-[min(360px,calc(100vw-2rem))] flex-col overflow-y-auto rounded-xl glass-panel-accent shadow-panel"
        >
          <div className="relative h-36 w-full shrink-0 overflow-hidden bg-space-deep">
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
            <span className={`absolute top-2 right-2 rounded-full border px-2.5 py-1 text-xs font-semibold ${accuracyLabel.color}`}>
              {accuracyLabel.text}
            </span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/70 text-sm text-white hover:bg-black"
            >
              ✕
            </button>
          </div>

          <div className="space-y-3 p-4">
            <div className="space-y-1">
              <h3 className="font-display text-lg leading-snug text-white">{object.name}</h3>
              <p className="break-words text-sm leading-snug text-accent-cyan">{object.mission}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <Detail label="Planet" value={object.planet} />
              <Detail label="Type" value={object.type} />
              <Detail label="Arrived" value={object.arrivalDate} />
              <Detail
                label="Coordinates"
                value={`${object.latitude.toFixed(2)}, ${object.longitude.toFixed(2)}`}
              />
            </div>

            <button
              onClick={() => onOpenStory(object)}
              className="w-full rounded-lg border border-gold/40 bg-gold/15 py-2.5 text-sm font-display tracking-wide text-gold-light transition hover:bg-gold/25"
            >
              Explore Full Story →
            </button>
            <a
              href={object.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-lg border border-white/15 bg-white/5 py-2.5 text-center text-sm text-slate-200 transition hover:bg-white/10"
            >
              Open Official Mission Source ↗
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Detail({ label, value }) {
  return (
    <div className="min-w-0 rounded-lg border border-white/10 bg-black/25 px-2.5 py-2">
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <p className="break-words text-sm leading-snug text-white">{value}</p>
    </div>
  );
}
