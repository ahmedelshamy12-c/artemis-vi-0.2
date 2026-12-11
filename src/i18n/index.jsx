import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from './translations';
import { LANGUAGES, DEFAULT_LANGUAGE, languageByCode, detectLanguage } from './languages';

/**
 * i18n
 * A tiny provider: current language, a `t(key, vars)` lookup with English
 * fallback, and the document's `lang`/`dir` kept in sync so Arabic flips the
 * whole layout to right-to-left.
 *
 * The choice is remembered in localStorage, and a first visit follows the
 * browser's language when we support it.
 */

const STORAGE_KEY = 'artemisvi-lang';

const I18nContext = createContext(null);

function initialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch {
    /* storage blocked — fall through to detection */
  }
  const detected = detectLanguage();
  return translations[detected] ? detected : DEFAULT_LANGUAGE;
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLanguage);
  const meta = languageByCode(lang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = meta.dir;
    root.dataset.lang = lang;
  }, [lang, meta.dir]);

  const setLang = useCallback((code) => {
    if (!translations[code]) return;
    setLangState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key, vars) => {
      const dict = translations[lang] || translations[DEFAULT_LANGUAGE];
      let str = dict[key] ?? translations[DEFAULT_LANGUAGE][key] ?? key;
      if (vars) {
        Object.keys(vars).forEach((name) => {
          str = str.split(`{${name}}`).join(String(vars[name]));
        });
      }
      return str;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      dir: meta.dir,
      isRTL: meta.dir === 'rtl',
      languages: LANGUAGES,
      language: meta,
    }),
    [lang, setLang, t, meta]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}
