import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../../i18n';
import { SUPABASE_SQL, isValidSupabaseUrl, looksLikeAnonKey, hostOf } from '../../community/supabaseConfig';

/**
 * BackendPanel
 * The "go live" step: paste a Supabase project URL and its anon key, and the
 * room switches from browser-local storage to a table that everyone shares.
 * It also carries the exact SQL to run in Supabase, with a copy button, so the
 * setup is three screens and no guessing.
 */
export default function BackendPanel({ open, onClose, connection, config, onConnect, onDisconnect }) {
  const { t } = useI18n();
  const [url, setUrl] = useState(config?.url || '');
  const [key, setKey] = useState(config?.key || '');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showSql, setShowSql] = useState(false);

  useEffect(() => {
    if (open) {
      setUrl(config?.url || '');
      setKey(config?.key || '');
      setError('');
      setCopied(false);
    }
  }, [open, config?.url, config?.key]);

  const live = !!config && connection?.status === 'ready';
  const realtimeOk = connection?.realtime === 'subscribed';

  const submit = (e) => {
    e.preventDefault();
    if (!isValidSupabaseUrl(url)) {
      setError(t('live.badUrl'));
      return;
    }
    if (!looksLikeAnonKey(key)) {
      setError(t('live.badKey'));
      return;
    }
    setError('');
    onConnect(url, key);
  };

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SQL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowSql(true);
    }
  };

  const statusTone = !config
    ? 'text-slate-400 bg-white/5 border-space-border'
    : connection?.status === 'error'
      ? 'text-red-300 bg-red-500/10 border-red-500/30'
      : live
        ? 'text-[#5ce1a4] bg-[#5ce1a4]/10 border-[#5ce1a4]/30'
        : 'text-gold-light bg-gold/10 border-gold/30';

  const statusLabel = !config
    ? t('live.pill.local')
    : connection?.status === 'error'
      ? t('live.pill.error')
      : live
        ? t('live.pill.live')
        : t('live.pill.connecting');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 z-[90] flex items-center justify-center px-4 bg-space-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-2xl border border-accent-blue/25 w-full max-w-lg p-5 sm:p-6 relative max-h-[90%] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-3 end-3 text-slate-500 hover:text-gold-light text-lg leading-none"
              aria-label={t('comm.close')}
            >
              ✕
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">⚡</span>
              <h2 className="font-display text-lg text-gold-light">{t('live.title')}</h2>
            </div>

            <span className={`inline-flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-full border mb-3 ${statusTone}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {statusLabel}
              {config && <span className="opacity-70">· {hostOf(config.url)}</span>}
            </span>

            <p className="text-[12px] leading-relaxed text-slate-300 mb-4">
              {live ? t('live.connectedBody') : t('live.intro')}
            </p>

            {config && (
              <div className="mb-4 space-y-1.5 text-[11px]">
                <p className={realtimeOk ? 'text-[#5ce1a4]' : 'text-gold-light'}>
                  {realtimeOk ? t('live.realtimeOk') : t('live.realtimeOff')}
                </p>
                {connection?.error && <p className="text-red-300 break-words">{connection.error}</p>}
              </div>
            )}

            <form onSubmit={submit} className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-slate-500 mb-1">
                  {t('live.urlLabel')}
                </label>
                <input
                  dir="ltr"
                  value={url}
                  onChange={(e) => { setUrl(e.target.value); setError(''); }}
                  placeholder="https://abcdefgh.supabase.co"
                  className="w-full bg-space-panel/70 border border-space-border rounded-lg px-3 py-2 text-[12px] font-mono text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-gold/40"
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-slate-500 mb-1">
                  {t('live.keyLabel')}
                </label>
                <textarea
                  dir="ltr"
                  value={key}
                  onChange={(e) => { setKey(e.target.value); setError(''); }}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9…"
                  rows={2}
                  className="w-full bg-space-panel/70 border border-space-border rounded-lg px-3 py-2 text-[11px] font-mono text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none break-all"
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>

              {error && <p className="text-[11px] text-red-400">{error}</p>}

              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-gold to-gold-light text-space-black font-display text-sm tracking-wide hover:scale-[1.01] transition-transform"
                >
                  {live ? t('live.reconnect') : t('live.connect')}
                </button>
                {config && (
                  <button
                    type="button"
                    onClick={onDisconnect}
                    className="px-4 py-2.5 rounded-lg border border-space-border text-slate-400 text-sm hover:text-slate-100 hover:bg-white/5 transition"
                  >
                    {t('live.disconnect')}
                  </button>
                )}
              </div>
            </form>

            <div className="mt-5 pt-4 border-t border-gold/10">
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{t('live.stepsTitle')}</p>
                <div className="flex items-center gap-2">
                  <button onClick={copySql} className="text-[11px] text-accent-cyan hover:underline">
                    {copied ? t('live.copied') : t('live.copySql')}
                  </button>
                  <button onClick={() => setShowSql((s) => !s)} className="text-[11px] text-slate-400 hover:text-slate-200">
                    {showSql ? t('live.hideSql') : t('live.showSql')}
                  </button>
                </div>
              </div>

              <ol className="list-decimal ms-4 space-y-1 text-[11.5px] leading-relaxed text-slate-300">
                <li>{t('live.step1')}</li>
                <li>{t('live.step2')}</li>
                <li>{t('live.step3')}</li>
                <li>{t('live.step4')}</li>
              </ol>

              {showSql && (
                <pre
                  dir="ltr"
                  className="mt-3 max-h-56 overflow-auto rounded-lg bg-space-deep/80 border border-space-border p-3 text-[10.5px] leading-relaxed text-slate-300 font-mono whitespace-pre"
                >
{SUPABASE_SQL}
                </pre>
              )}

              <p className="mt-3 text-[10.5px] leading-relaxed text-slate-500">{t('live.publishNote')}</p>
              <p className="mt-2 text-[10.5px] leading-relaxed text-slate-500">{t('live.tradeoff')}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
