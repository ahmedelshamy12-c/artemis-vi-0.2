import Avatar, { StatusDot } from './Avatar';
import { ROLES } from '../../community/communityData';
import { useI18n } from '../../i18n';

/**
 * MemberList
 * The right rail: everyone in the space, grouped by role, online first.
 */
export default function MemberList({ members, onOpenSettings, onClose }) {
  const { t } = useI18n();
  const groups = Object.entries(ROLES)
    .sort((a, b) => a[1].order - b[1].order)
    .map(([key, meta]) => ({
      key,
      meta,
      people: members
        .filter((m) => m.role === key)
        .sort((a, b) => {
          const rank = { online: 0, idle: 1, offline: 2 };
          return (rank[a.status] ?? 3) - (rank[b.status] ?? 3) || a.name.localeCompare(b.name);
        }),
    }))
    .filter((g) => g.people.length);

  const online = members.filter((m) => m.status !== 'offline').length;

  return (
    <aside className="h-full w-[220px] shrink-0 flex flex-col bg-space-navy/80 border-l border-gold/10">
      <div className="px-4 py-4 border-b border-gold/10 flex items-center justify-between">
        <div>
          <p className="font-display text-[12px] text-gold-light tracking-wide">{t('comm.crew')}</p>
          <p className="text-[10px] text-slate-500">
            {t('comm.crewCount', { online, total: members.length })}
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden text-slate-500 hover:text-gold-light text-lg leading-none"
            aria-label="Close member list"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto px-2 py-3 space-y-4">
        {groups.map((group) => (
          <div key={group.key}>
            <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              {t(`comm.role.${group.key}`)} — {group.people.length}
            </p>
            <ul className="space-y-0.5">
              {group.people.map((member) => {
                const offline = member.status === 'offline';
                const isMe = member.id === 'me';
                return (
                  <li key={member.id}>
                    <button
                      onClick={isMe ? onOpenSettings : undefined}
                      className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-left transition ${
                        isMe ? 'hover:bg-white/5' : 'hover:bg-white/[0.04]'
                      }`}
                      title={member.title || group.meta.label}
                    >
                      <div className="relative flex items-end">
                        <Avatar member={member} size={28} />
                        <span className="absolute -right-1 bottom-0">
                          <StatusDot status={member.status} size={9} />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-[12px] truncate leading-tight ${
                            offline ? 'text-slate-500' : 'text-slate-200'
                          }`}
                          style={!offline ? { color: member.color || group.meta.color } : undefined}
                        >
                          {member.name}
                          {isMe && <span className="text-[9px] text-slate-500 ms-1">({t('comm.you')})</span>}
                        </p>
                        <p className="text-[10px] text-slate-600 truncate leading-tight">
                          {isMe ? t('comm.you') : member.title || t(`comm.role.${group.key}`)}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
