import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Avatar from './Avatar';
import { AVATAR_COLORS } from '../../community/communityData';
import { useI18n } from '../../i18n';

/**
 * IdentityModal
 * Two jobs in one panel: the first-visit "join the crew" prompt (pick a
 * display name and a color) and later profile edits, including clearing the
 * sample messages or resetting the whole community.
 */
export default function IdentityModal({
  open,
  mode,
  identity,
  demoCount = 0,
  onJoin,
  onUpdate,
  onClose,
  onClearDemo,
  onReset,
}) {
  const { t } = useI18n();
  const [name, setName] = useState(identity.name || '');
  const [color, setColor] = useState(identity.color || AVATAR_COLORS[0]);

  useEffect(() => {
    if (open) {
      setName(identity.name || '');
      setColor(identity.color || AVATAR_COLORS[0]);
    }
  }, [open, identity.name, identity.color]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const isJoin = mode === 'join';
  const valid = name.trim().length >= 2;

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    if (isJoin) onJoin(name, color);
    else onUpdate({ name, color });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-[80] flex items-center justify-center px-4 bg-space-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-2xl border border-gold/25 w-full max-w-sm p-6 relative"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-slate-500 hover:text-gold-light text-lg leading-none"
              aria-label={t('comm.close')}
            >
              ✕
            </button>

            <div className="text-center space-y-1 mb-5">
              <div className="text-2xl">{isJoin ? '🧑‍🚀' : '⚙️'}</div>
              <h2 className="font-display text-lg text-gold-light">
                {isJoin ? t('comm.joinTitle') : t('comm.profile')}
              </h2>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {isJoin ? t('comm.joinSub') : t('comm.profileSub')}
              </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar member={{ name: name || '?', color, role: 'crew' }} size={48} />
                <div className="flex-1">
                  <label className="block text-[10px] uppercase tracking-wider text-slate-500 mb-1">
                    {t('comm.nameLabel')}
                  </label>
                  <input
                    autoFocus
                    dir="auto"
                    value={name}
                    onChange={(e) => setName(e.target.value.slice(0, 24))}
                    placeholder={t('signin.namePlaceholder')}
                    className="w-full bg-space-panel/70 border border-space-border rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-slate-500 mb-1.5">
                  {t('comm.colorLabel')}
                </label>
                <div className="flex gap-2">
                  {AVATAR_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-7 h-7 rounded-full transition ${
                        color === c ? 'ring-2 ring-offset-2 ring-offset-space-panel' : 'opacity-70 hover:opacity-100'
                      }`}
                      style={{ background: c, '--tw-ring-color': c }}
                      aria-label={`Color ${c}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={!valid}
                  className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-gold to-gold-light text-space-black font-display text-sm tracking-wide disabled:opacity-40 hover:scale-[1.01] transition-transform"
                >
                  {isJoin ? t('comm.joinCta') : t('comm.save')}
                </button>
                {isJoin && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-lg border border-space-border text-slate-400 text-sm hover:text-slate-200 hover:bg-white/5 transition"
                  >
                    {t('comm.browse')}
                  </button>
                )}
              </div>
            </form>

            {!isJoin && (
              <div className="mt-5 pt-4 border-t border-gold/10 space-y-2">
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Local data</p>
                <button
                  onClick={onClearDemo}
                  disabled={!demoCount}
                  className="w-full text-left text-[12px] px-2 py-1.5 rounded-md text-slate-400 hover:text-slate-100 hover:bg-white/5 disabled:opacity-40 transition"
                >
                  {t('comm.clearSamples', { n: demoCount })}
                </button>
                <button
                  onClick={onReset}
                  className="w-full text-left text-[12px] px-2 py-1.5 rounded-md text-slate-400 hover:text-red-300 hover:bg-red-500/10 transition"
                >
                  {t('comm.reset')}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
