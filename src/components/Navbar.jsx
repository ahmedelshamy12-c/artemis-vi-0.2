import { NavLink } from 'react-router-dom';
import Logo from './Logo';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <nav className="relative z-[100] flex items-center justify-between px-5 sm:px-8 py-4 glass-panel border-b border-gold/10">
      <NavLink to="/" className="shrink-0">
        <Logo size={38} />
      </NavLink>

      <div className="flex items-center gap-1 sm:gap-2">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              `px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-display tracking-wide transition ${
                isActive ? 'text-gold-light bg-gold/10 border border-gold/30' : 'text-slate-300 hover:text-gold-light'
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
        <NavLink
          to="/explore"
          className={({ isActive }) =>
            `ml-1 sm:ml-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-display tracking-wide transition border ${
              isActive
                ? 'text-space-black bg-gradient-to-r from-gold to-gold-light border-gold-light'
                : 'text-gold-light border-gold/40 hover:bg-gold/15'
            }`
          }
        >
          Launch Explorer 🚀
        </NavLink>
      </div>
    </nav>
  );
}
