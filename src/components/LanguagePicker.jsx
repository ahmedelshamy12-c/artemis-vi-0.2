import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { LANGUAGES } from '../i18n/languages';

/**
 * LanguagePicker
 * `variant="grid"` — the full ten-language chooser used on the sign-in page.
 * `variant="menu"` — a compact globe dropdown for the navbar, so the language
 * can be changed anywhere without going back to sign-in.
 */
export default function LanguagePicker({ variant = 'menu', className = '' }) {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (variant === 'grid') {
    return (
      <div className={className}>
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
          {t('signin.languageLabel')}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="radiogroup" aria-label={t('signin.languageLabel')}>
          {LANGUAGES.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setLang(l.code)}
                dir={l.dir}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-sm transition text-start ${
                  active
                    ? 'bg-gold/[0.12] border-gold/60 text-gold-light shadow-glow-gold'
                    : 'bg-space-panel/50 border-space-border text-slate-300 hover:border-gold/35 hover:text-slate-100'
                }`}
              >
                <span className="truncate">{l.native}</span>
                <span className="text-[9px] uppercase tracking-wider opacity-60">{l.code}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-xs sm:text-sm text-slate-300 hover:text-gold-light border border-transparent hover:border-gold/25 transition"
        aria-haspopup="listbox"
        aria-expanded={open}
        title={t('nav.language')}
      >
        <span className="text-sm leading-none">🌐</span>
        <span className="hidden sm:inline">{current.native}</span>
        <span className="sm:hidden uppercase">{current.code}</span>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute end-0 top-full mt-2 z-[120] w-48 max-h-72 overflow-y-auto rounded-xl bg-space-panel border border-gold/25 shadow-panel p-1.5"
        >
          {LANGUAGES.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                role="option"
                aria-selected={active}
                dir={l.dir}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-[13px] transition text-start ${
                  active ? 'bg-gold/[0.14] text-gold-light' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <span className="truncate">{l.native}</span>
                {active && <span className="text-[10px] text-gold">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
