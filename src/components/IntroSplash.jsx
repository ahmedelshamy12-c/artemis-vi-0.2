import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * IntroSplash
 * A short, cinematic logo intro shown once per browser session (mission
 * control style: scanning rings, a status readout, then the logo resolving
 * into focus). Dismisses automatically after a few seconds, or instantly
 * on click/tap/key press for anyone who wants to skip it.
 */
export default function IntroSplash() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('intro-shown'));

  useEffect(() => {
    if (!visible) return undefined;
    const dismiss = () => {
      sessionStorage.setItem('intro-shown', '1');
      setVisible(false);
    };
    const timer = setTimeout(dismiss, 3400);
    window.addEventListener('keydown', dismiss);
    window.addEventListener('click', dismiss);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('click', dismiss);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[3000] bg-space-black flex flex-col items-center justify-center overflow-hidden cursor-pointer"
        >
          <div className="starfield" />

          {/* Distant planet reveal + craft flyby for extra cinematic depth */}
          <motion.div
            className="absolute top-[12%] w-40 h-40 sm:w-56 sm:h-56 rounded-full"
            style={{ background: 'radial-gradient(circle at 35% 35%, #3a5a86, #0a1726 70%)', boxShadow: '0 0 70px 8px rgba(79,182,255,0.18)' }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.85, scale: 1, y: [0, -10, 0] }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 1.2 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
          />
          <motion.div
            className="absolute top-[18%] text-2xl"
            initial={{ left: '-10%', opacity: 0 }}
            animate={{ left: '110%', opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.5, delay: 0.8, times: [0, 0.1, 0.85, 1] }}
          >
            🛰️
          </motion.div>

          {/* Scanning rings */}
          <div className="relative w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center">
            <motion.div
              className="absolute inset-0 rounded-full border border-gold/30"
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: [0, 0.6, 0.15] }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-accent-blue/25"
              initial={{ scale: 0.2, opacity: 0, rotate: 0 }}
              animate={{ scale: 1.15, opacity: [0, 0.5, 0.2], rotate: 90 }}
              transition={{ duration: 2.2, ease: 'easeOut', delay: 0.15 }}
            />
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: '0 0 60px 10px rgba(212,175,106,0.18)' }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: 0.3 }}
            />

            <motion.img
              src="/logo.png"
              onError={(e) => { e.currentTarget.src = '/logo-placeholder.svg'; }}
              alt="Artemis VI"
              className="relative z-10 w-32 h-32 sm:w-44 sm:h-44 object-contain rounded-full"
              initial={{ opacity: 0, scale: 0.7, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 0.4, ease: 'easeOut' }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="mt-8 text-center space-y-1"
          >
            <p className="font-display text-xl sm:text-2xl shimmer-text tracking-[0.2em]">ARTEMIS VI</p>
            <p className="text-[11px] sm:text-xs text-slate-500 tracking-[0.3em] uppercase">
              Mission Initializing
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.4, 1] }}
            transition={{ duration: 1.6, delay: 1.9, times: [0, 0.3, 0.6, 1] }}
            className="mt-10 w-48 sm:w-64 h-[2px] bg-space-border overflow-hidden rounded-full"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-gold/40 via-gold-light to-accent-cyan/60"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.4, delay: 0.9, ease: 'easeInOut' }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 2.6 }}
            className="absolute bottom-8 text-[10px] text-slate-600 tracking-widest uppercase"
          >
            Click anywhere to continue
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
