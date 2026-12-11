import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import LanguagePicker from './LanguagePicker';
import { useI18n } from '../i18n';

/**
 * Navbar
 * Site navigation, translated through the i18n provider. On narrow screens
 * the text links collapse into a menu so the row never overflows; the
 * language picker stays visible everywhere.
 */
export default function Navbar() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const links = [
    { to: '/', key: 'nav.home', end: true },
    { to: '/about', key: 'nav.about' },
    { to: '/contact', key: 'nav.contact' },
    { to: '/community', key: 'nav.community' },
  ];

  const linkClass = ({ isActive }) =>
    `px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-display tracking-wide transition whitespace-nowrap ${
      isActive ? 'text-gold-light bg-gold/10 border border-gold/30' : 'text-slate-300 hover:text-gold-light border border-transparent'
    }`;

  return (
    <nav className="relative z-[100] flex items-center justify-between gap-2 px-3 sm:px-8 py-3 glass-panel border-b border-gold/10">
      <NavLink to="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
        <Logo size={36} showText={false} className="md:hidden" />
        <Logo size={38} className="hidden md:flex" />
      </NavLink>

      <div className="hidden md:flex items-center gap-1">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
            {t(l.key)}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-1 sm:gap-1.5">
        <NavLink
          to="/explore"
          className={({ isActive }) =>
            `px-2.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-display tracking-wide transition border whitespace-nowrap ${
              isActive
                ? 'text-space-black bg-gradient-to-r from-gold to-gold-light border-gold-light'
                : 'text-gold-light border-gold/40 hover:bg-gold/15'
            }`
          }
        >
          🚀 <span className="hidden sm:inline">{t('nav.explore')}</span>
        </NavLink>

        <a
          href="/game/index.html"
          className="px-2.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-display tracking-wide transition border text-accent-cyan border-accent-blue/40 hover:bg-accent-blue/15 whitespace-nowrap"
        >
          🎮 <span className="hidden sm:inline">{t('nav.game')}</span>
        </a>

        <LanguagePicker />

        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden w-9 h-9 rounded-lg text-slate-300 hover:text-gold-light hover:bg-white/5 flex items-center justify-center"
          aria-label={menuOpen ? t('comm.close') : 'Menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden absolute top-full inset-x-0 glass-panel border-b border-gold/15 px-3 py-2 flex flex-col gap-0.5">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-display tracking-wide transition ${
                  isActive ? 'text-gold-light bg-gold/10' : 'text-slate-300 hover:bg-white/5'
                }`
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
