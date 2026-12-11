import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import MissionVideo from './MissionVideo';

/**
 * ObjectDetailsCard
 * The full "mission story" panel, driven entirely by the `object` prop so
 * other developers integrating this globe elsewhere in the project can
 * reuse or relocate it freely.
 */
export default function ObjectDetailsCard({ object, onClose }) {
  return createPortal(
    <AnimatePresence>
      {object && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-[1400] md:hidden"
          />
          <motion.aside
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[440px] z-[1500] glass-panel border-l border-gold/20 shadow-panel overflow-y-auto"
          >
            <div className="relative h-60 w-full bg-space-deep">
              <img
                src={object.image}
                alt={object.name}
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-black via-space-black/40 to-transparent" />
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 border border-white/10 text-white hover:bg-black/70 transition flex items-center justify-center"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <p className="text-xs uppercase tracking-widest text-gold mb-1">
                  {object.planet} · {object.type}
                </p>
                <h2 className="font-display text-xl text-white leading-tight">{object.name}</h2>
              </div>
            </div>

            <div className="p-5 space-y-5">
              <section className="grid grid-cols-2 gap-3">
                <InfoBlock label="Mission" value={object.mission} />
                <InfoBlock label="Arrival Date" value={object.arrivalDate} />
                <InfoBlock label="Coordinates" value={`${object.latitude.toFixed(4)}°, ${object.longitude.toFixed(4)}°`} />
                <InfoBlock label="Coordinate Accuracy" value={object.coordinateAccuracy === 'confirmed' ? 'Confirmed' : 'Approximate'} />
              </section>

              <section>
                <h4 className="text-xs uppercase tracking-widest text-slate-400 mb-1">Current Status</h4>
                <p className="text-sm text-slate-200 leading-relaxed">{object.status}</p>
              </section>

              <section>
                <h4 className="text-xs uppercase tracking-widest text-slate-400 mb-1">Mission Story</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{object.description}</p>
              </section>

              <MissionVideo object={object} />

              <a
                href={object.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full py-2.5 rounded-lg bg-gold/15 border border-gold/40 text-gold-light text-sm font-display tracking-wide hover:bg-gold/25 transition"
              >
                Open Official Mission Source ↗
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="bg-space-panel/50 border border-space-border rounded-lg px-3 py-2">
      <p className="text-[10px] uppercase tracking-widest text-slate-500">{label}</p>
      <p className="text-sm text-slate-100 mt-0.5">{value}</p>
    </div>
  );
}
