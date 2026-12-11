import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const STATS = [
  { value: '33', label: 'Mapped Objects' },
  { value: '2', label: 'Worlds Explored' },
  { value: '30+', label: 'Missions Documented' },
  { value: '1966–2024', label: 'Years Spanned' },
];

const STEPS = [
  {
    icon: '🛰️',
    title: 'Pick a World',
    text: 'Switch between a real, rotatable Moon and Mars — built from actual NASA surface imagery.',
  },
  {
    icon: '📍',
    title: 'Find the Hardware',
    text: 'Orbit the globe and click any glowing marker to reveal the equipment resting there.',
  },
  {
    icon: '📖',
    title: 'Read the Story',
    text: "Open a full mission dossier: arrival date, status, coordinates, and the story behind it.",
  },
];

const FEATURES = [
  { icon: '🌕', title: 'A Real Rotatable Globe', text: 'Not a flat map — a true 3D Moon & Mars you can orbit and zoom, built from NASA-derived surface textures.' },
  { icon: '📍', title: 'Verified Coordinates', text: 'Every marker uses a real, sourced location — labeled confirmed or approximate. Nothing is invented.' },
  { icon: '📖', title: 'Mission Storytelling', text: 'A full dossier for every object: purpose, status, timeline, and a mission video to bring it to life.' },
  { icon: '🔍', title: 'Search & Filter', text: 'Search by name, or filter by equipment type and mission to focus on exactly what interests you.' },
  { icon: '🎬', title: 'Cinematic Intro', text: 'A mission-control-style splash sets the tone the moment you arrive.' },
  { icon: '✨', title: 'Built for Space Apps', text: 'Designed end-to-end as a NASA Space Apps Challenge submission, by Team Artemis VI.' },
];

export default function Home() {
  return (
    <div className="relative w-full min-h-full overflow-y-auto">
      <div className="starfield fixed" />
      <div className="mission-grid fixed pointer-events-none" />

      {/* Hero */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-14 sm:pt-20 pb-10 flex flex-col items-center text-center gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center"
        >
          <div className="orbit-ring orbit-spin-slow inset-0" />
          <div className="orbit-ring orbit-spin-slower" style={{ inset: '-14px' }} />
          <img
            src="/logo.png"
            onError={(e) => { e.currentTarget.src = '/logo-placeholder.svg'; }}
            alt="Artemis VI logo"
            className="relative z-10 w-24 h-24 sm:w-32 sm:h-32 object-contain rounded-full drop-shadow-[0_0_20px_rgba(212,175,106,0.4)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-4"
        >
          <p className="text-[11px] sm:text-xs tracking-[0.35em] uppercase text-gold/70">
            NASA Space Apps Challenge · Team Artemis VI
          </p>
          <h1 className="font-display text-3xl sm:text-5xl shimmer-text tracking-wide leading-tight">
            Abandoned but Not Forgotten
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A living, explorable 3D atlas of the real rovers, landers, and descent stages humanity
            left behind on the Moon and Mars. Drag the globe, orbit around it, click a marker — and
            discover the story of what we left there.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 pt-1"
        >
          <Link
            to="/explore"
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-gold to-gold-light text-space-black font-display tracking-wide shadow-glow-gold hover:scale-[1.03] transition-transform"
          >
            🚀 Launch the Explorer
          </Link>
          <Link
            to="/about"
            className="px-8 py-3 rounded-lg glass-panel border border-gold/30 text-gold-light font-display tracking-wide hover:bg-gold/10 transition"
          >
            Learn About the Project
          </Link>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-4xl mx-auto px-6 pb-16"
      >
        <div className="glass-panel rounded-2xl border border-gold/15 grid grid-cols-2 sm:grid-cols-4 divide-x divide-gold/10">
          {STATS.map((s) => (
            <div key={s.label} className="px-3 py-5 text-center">
              <p className="font-display text-xl sm:text-2xl text-gold-light">{s.value}</p>
              <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* How it works */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-16">
        <h2 className="font-display text-lg text-center text-gold-light tracking-wide mb-8">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="glass-panel rounded-xl p-5 border border-gold/15 relative"
            >
              <span className="absolute -top-3 -left-3 w-7 h-7 rounded-full bg-gradient-to-br from-gold to-gold-light text-space-black font-display text-xs flex items-center justify-center shadow-glow-gold">
                {i + 1}
              </span>
              <div className="text-2xl mb-2">{s.icon}</div>
              <h3 className="font-display text-sm text-gold-light mb-1">{s.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Game promo */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-2xl border border-accent-blue/25 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 text-left"
        >
          <div className="text-5xl">🎮</div>
          <div className="flex-1">
            <p className="text-[11px] tracking-[0.3em] uppercase text-accent-cyan mb-1">New — Playable Adventure</p>
            <h3 className="font-display text-lg text-white mb-1">ARTEMIS VI: The Lost Legacy</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Become a space explorer. Scan real abandoned equipment, complete missions, earn XP and badges,
              and build your own Space Exploration Collection — across the Moon and Mars.
            </p>
          </div>
          <a
            href="/game/index.html"
            className="shrink-0 px-6 py-3 rounded-lg bg-gradient-to-r from-accent-blue to-accent-cyan text-space-black font-display tracking-wide shadow-glow hover:scale-[1.03] transition-transform whitespace-nowrap"
          >
            Play Now →
          </a>
        </motion.div>
      </section>

      {/* Community promo */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-2xl border border-gold/25 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 text-left"
        >
          <div className="text-5xl">💬</div>
          <div className="flex-1">
            <p className="text-[11px] tracking-[0.3em] uppercase text-gold/80 mb-1">New — Community Space</p>
            <h3 className="font-display text-lg text-white mb-1">ARTEMIS VI HQ</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Channels, replies, reactions and a crew list — the team's own room, built into this site.
              Choose one of ten languages, pick a name, and you are in.
            </p>
          </div>
          <Link
            to="/community"
            className="shrink-0 px-6 py-3 rounded-lg bg-gradient-to-r from-gold to-gold-light text-space-black font-display tracking-wide shadow-glow-gold hover:scale-[1.03] transition-transform whitespace-nowrap"
          >
            Enter the community →
          </Link>
        </motion.div>
      </section>

      {/* Features grid */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-20">
        <h2 className="font-display text-lg text-center text-gold-light tracking-wide mb-8">
          What Makes This Different
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass-panel rounded-xl p-5 border border-gold/15 text-left hover:border-gold/35 transition"
            >
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-display text-sm text-gold-light mb-1">{f.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <Link
            to="/explore"
            className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-gold to-gold-light text-space-black font-display tracking-wide shadow-glow-gold hover:scale-[1.03] transition-transform"
          >
            Begin the Expedition →
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
