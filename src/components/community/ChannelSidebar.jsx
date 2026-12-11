import { motion } from 'framer-motion';
import Avatar from './Avatar';
import { useI18n } from '../../i18n';

/**
 * ChannelSidebar
 * The server rail + channel list, Discord-style: grouped channels, unread
 * counts, and the current identity card at the bottom.
 */
export default function ChannelSidebar({
  groups,
  activeId,
  onSelect,
  unread,
  identity,
  joined,
  onlineCount,
  onOpenSettings,
  onOpenInfo,
  onClose,
}) {
  const { t } = useI18n();

  return (
    <aside className="h-full w-[236px] shrink-0 flex flex-col bg-space-navy/95 border-r border-gold/10">
      {/* Server header */}
      <div className="px-4 py-4 border-b border-gold/10 flex items-center gap-3">
        <img
          src="/logo.png"
          onError={(e) => { e.currentTarget.src = '/logo-placeholder.svg'; }}
          alt=""
          className="w-9 h-9 rounded-full object-contain bg-space-deep border border-gold/25"
        />
        <div className="min-w-0">
          <p className="font-display text-[13px] text-gold-light leading-tight truncate">ARTEMIS VI HQ</p>
          <p className="text-[10px] text-slate-500 tracking-wider uppercase truncate">
            {t('comm.online', { n: onlineCount })}
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto lg:hidden text-slate-500 hover:text-gold-light text-lg leading-none px-1"
            aria-label="Close channel list"
          >
            ✕
          </button>
        )}
      </div>

      {/* Channels */}
      <div className="flex-1 min-h-0 overflow-y-auto px-2 py-3">
        {groups.map((group) => (
          <div key={group.id} className="mb-4">
            <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.channels.map((channel) => {
                const active = channel.id === activeId;
                const count = unread[channel.id] || 0;
                return (
                  <li key={channel.id}>
                    <button
                      onClick={() => onSelect(channel.id)}
                      title={channel.topic}
                      className={`group w-full flex items-center gap-2 px-2 py-[7px] rounded-md text-left transition ${
                        active
                          ? 'bg-gold/[0.12] text-gold-light border border-gold/25'
                          : count > 0
                            ? 'text-slate-100 hover:bg-white/5 border border-transparent'
                            : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      <span className={`text-sm leading-none ${active ? 'text-gold' : 'text-slate-500'}`}>#</span>
                      <span className={`flex-1 truncate text-[13px] ${count > 0 && !active ? 'font-semibold' : ''}`}>
                        {channel.name}
                      </span>
                      {count > 0 && !active && (
                        <span className="text-[10px] px-1.5 py-[1px] rounded-full bg-gold text-space-black font-semibold">
                          {count > 9 ? '9+' : count}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <button
          onClick={onOpenInfo}
          className="w-full text-left px-2 py-2 text-[11px] text-slate-500 hover:text-accent-cyan transition"
        >
          ⓘ {t('comm.about')}
        </button>
      </div>

      {/* Identity card */}
      <div className="border-t border-gold/10 p-2.5">
        <div className="flex items-center gap-2 px-1 py-1 rounded-md bg-space-deep/60 border border-space-border/70">
          <div className="relative flex items-end">
            <Avatar
              member={{ name: joined ? identity.name : '?', color: joined ? identity.color : '#4a5570', role: 'crew' }}
              size={30}
            />
            <span className="absolute -right-1 bottom-0 w-2.5 h-2.5 rounded-full bg-[#5ce1a4] border-2 border-space-deep" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] text-slate-100 truncate leading-tight">
              {joined ? identity.name : t('comm.guest')}
            </p>
            <p className="text-[10px] text-slate-500 leading-tight">
              {joined ? t('comm.statusOnline') : t('comm.notJoined')}
            </p>
          </div>
          <button
            onClick={onOpenSettings}
            title={t('comm.settings')}
            className="text-slate-500 hover:text-gold-light transition px-1"
            aria-label={t('comm.settings')}
          >
            ⚙
          </button>
        </div>
      </div>
    </aside>
  );
}
