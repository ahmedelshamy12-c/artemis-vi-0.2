import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../../i18n';

/**
 * InfoModal
 * Explains plainly what this community is: a working Discord-style space
 * that stores everything in the browser, with sample messages so it is not
 * empty, and a documented seam for a real backend.
 */
export default function InfoModal({ open, onClose, onClearDemo, demoCount, onOpenBackend, connection, hasConfig }) {
  const { t } = useI18n();
  const live = hasConfig && connection?.status === 'ready';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 z-[80] flex items-center justify-center px-4 bg-space-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-2xl border border-accent-blue/25 w-full max-w-md p-6 relative"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-slate-500 hover:text-gold-light text-lg leading-none"
              aria-label={t('comm.close')}
            >
              ✕
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🛰️</span>
              <h2 className="font-display text-lg text-gold-light">{t('comm.about')}</h2>
            </div>

            <div className="space-y-3 text-[12px] leading-relaxed text-slate-300">
              {live ? (
                <>
                  <p>{t('live.aboutBody')}</p>
                  <p className="text-slate-500 text-[11px]">
                    <code className="text-gold-light">public.artemis_messages · Supabase Realtime</code>
                  </p>
                </>
              ) : (
                <>
                  <p>{t('comm.aboutBody')}</p>
                  <p>{t('comm.aboutBody2')}</p>
                  <p className="text-slate-500 text-[11px]">
                    <code className="text-gold-light">localStorage · artemisvi-community-v1</code>
                  </p>
                </>
              )}
            </div>

            <button
              onClick={onOpenBackend}
              className="mt-4 w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-accent-blue/30 bg-accent-blue/[0.06] text-[12px] text-slate-200 hover:border-accent-cyan/50 transition"
            >
              <span className="flex items-center gap-2">
                <span>⚡</span>
                {live ? t('live.manage') : t('live.connectTitle')}
              </span>
              <span className="text-slate-500">{live ? t('live.pill.live') : t('live.pill.local')}</span>
            </button>

            <div className="mt-4 flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-gold to-gold-light text-space-black font-display text-sm tracking-wide hover:scale-[1.01] transition-transform"
              >
                {t('comm.gotIt')}
              </button>
              {demoCount > 0 && (
                <button
                  onClick={onClearDemo}
                  className="px-4 py-2.5 rounded-lg border border-space-border text-slate-400 text-sm hover:text-slate-100 hover:bg-white/5 transition"
                >
                  {t('comm.clearShort')}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
