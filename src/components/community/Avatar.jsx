import { ROLES } from '../../community/communityData';

/**
 * Avatar
 * Initial-based avatar with the member's role color. Deliberately no photo
 * uploads: an initial and a colour are enough to tell people apart, and they
 * travel with the message row, so live mode needs no file storage.
 */
export default function Avatar({ member, size = 40, className = '' }) {
  const color = member?.color || ROLES[member?.role]?.color || '#a7b4d0';
  const initial = (member?.name || '?').trim().charAt(0).toUpperCase();

  return (
    <div
      className={`shrink-0 rounded-full flex items-center justify-center font-display select-none ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.42),
        color,
        background: `linear-gradient(150deg, ${color}2e, ${color}0d)`,
        border: `1px solid ${color}66`,
        boxShadow: `0 0 14px ${color}22`,
      }}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}

export function StatusDot({ status, size = 10 }) {
  const map = {
    online: '#5ce1a4',
    idle: '#f0c85a',
    offline: '#4a5570',
  };
  const color = map[status] || map.offline;
  return (
    <span
      className="inline-block rounded-full"
      style={{
        width: size,
        height: size,
        background: color,
        boxShadow: status === 'offline' ? 'none' : `0 0 8px ${color}99`,
        border: '2px solid #070b16',
        marginLeft: -size / 2.5,
        marginTop: size * 1.2,
      }}
      title={status}
    />
  );
}
