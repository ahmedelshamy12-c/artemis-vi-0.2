import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import LanguagePicker from '../components/LanguagePicker';
import Avatar from '../components/community/Avatar';
import { AVATAR_COLORS } from '../community/communityData';
import { useI18n } from '../i18n';

/**
 * SignIn
 * The community's sign-in page. There are no passwords here: you pick a
 * language, a display name and an avatar color, and you are in. The language
 * choice is the real one — it switches the whole app immediately (and flips
 * the layout for Arabic), and it is remembered for next time.
 */
export default function SignIn({ onJoin, onBrowse }) {
  const { t, isRTL } = useI18n();
  const [name, setName] = useState('');
  const [color, setColor] = useState(AVATAR_COLORS[1]);
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError(t('signin.nameError'));
      return;
    }
    setError('');
    onJoin(name.trim(), color);
  };

  return (
    <div className="relative w-full h-full overflow-y-auto bg-space-black">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(79,182,255,0.10), transparent 70%), radial-gradient(ellipse 60% 50% at 50% 100%, rgba(212,175,106,0.07), transparent 70%)',
        }}
      />
      <div className="mission-grid pointer-events-none" />

      <div className="relative z-10 min-h-full flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-lg"
        >
          <div className="glass-panel rounded-2xl border border-gold/20 p-6 sm:p-8">
            <div className="flex flex-col items-center text-center gap-3 mb-6">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="orbit-ring orbit-spin-slow inset-0" />
                <img
                  src="/logo.png"
                  onError={(e) => { e.currentTarget.src = '/logo-placeholder.svg'; }}
                  alt="Artemis VI"
                  className="w-14 h-14 object-contain rounded-full"
                />
              </div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold/70">{t('signin.badge')}</p>
              <h1 className="font-display text-2xl sm:text-3xl shimmer-text leading-tight">
                {t('signin.title')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                {t('signin.subtitle')}
              </p>
            </div>

            <div className="gold-divider mb-5" />

            <form onSubmit={submit} className="space-y-5">
              <LanguagePicker variant="grid" />

              <div className="flex items-center gap-3">
                <Avatar member={{ name: name || '?', color, role: 'crew' }} size={46} />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="signin-name"
                    className="block text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-1"
                  >
                    {t('signin.nameLabel')}
                  </label>
                  <input
                    id="signin-name"
                    dir="auto"
                    value={name}
                    onChange={(e) => { setName(e.target.value.slice(0, 24)); setError(''); }}
                    placeholder={t('signin.namePlaceholder')}
                    className="w-full bg-space-panel/70 border border-space-border rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/50"
                    autoComplete="nickname"
                  />
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-1.5">
                  {t('signin.colorLabel')}
                </p>
                <div className="flex gap-2">
                  {AVATAR_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      aria-label={c}
                      aria-pressed={color === c}
                      className={`w-7 h-7 rounded-full transition ${
                        color === c ? 'ring-2 ring-offset-2 ring-offset-space-panel scale-105' : 'opacity-70 hover:opacity-100'
                      }`}
                      style={{ background: c, '--tw-ring-color': c }}
                    />
                  ))}
                </div>
              </div>

              {error && <p className="text-[11px] text-red-400">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-gold to-gold-light text-space-black font-display tracking-wide shadow-glow-gold hover:scale-[1.01] transition-transform"
              >
                {t('signin.enter')}
              </button>
            </form>

            <div className="mt-4 flex flex-col items-center gap-2">
              <button
                onClick={onBrowse}
                className="text-xs text-slate-400 hover:text-gold-light underline underline-offset-4"
              >
                {t('signin.browse')}
              </button>
              <p className="text-[10px] text-slate-600">{t('signin.note')}</p>
            </div>
          </div>

          <div className="text-center mt-4">
            <Link
              to="/"
              className="text-[11px] text-slate-500 hover:text-gold-light transition"
            >
              {isRTL ? '→' : '←'} {t('signin.back')}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
