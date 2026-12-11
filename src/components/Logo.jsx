import { useState } from 'react';

/**
 * Logo
 * Looks for the team's real logo at /public/logo.png first. Until that
 * file is added, it falls back to a simple placeholder mark so the layout
 * never looks broken.
 *
 * TO ADD THE REAL LOGO: drop the image file into the `public/` folder of
 * this project and name it exactly `logo.png` (or `logo.svg` — update the
 * `src` below to match). No other code needs to change.
 */
export default function Logo({ size = 44, showText = true, className = '' }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={failed ? '/logo-placeholder.svg' : '/logo.png'}
        onError={() => setFailed(true)}
        alt="Abandoned but Not Forgotten logo"
        style={{ width: size, height: size }}
        className="rounded-full object-contain drop-shadow-[0_0_12px_rgba(212,175,106,0.35)]"
      />
      {showText && (
        <span className="font-display text-sm sm:text-base shimmer-text tracking-wide leading-tight">
          Abandoned<br className="hidden sm:block" /> but Not Forgotten
        </span>
      )}
    </div>
  );
}
