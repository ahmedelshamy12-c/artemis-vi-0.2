import { useEffect, useMemo, useState } from 'react';
import { useCommunityStore } from '../community/useCommunityStore';
import { CHANNELS, CHANNEL_GROUPS } from '../community/communityData';
import ChannelSidebar from '../components/community/ChannelSidebar';
import MemberList from '../components/community/MemberList';
import MessageList from '../components/community/MessageList';
import Composer from '../components/community/Composer';
import IdentityModal from '../components/community/IdentityModal';
import InfoModal from '../components/community/InfoModal';
import BackendPanel from '../components/community/BackendPanel';
import SignIn from './SignIn';
import { useI18n } from '../i18n';

/**
 * Community
 * The Discord-style room: channel rail, conversation, crew list.
 *
 * First visit goes through the sign-in page (language + display name). After
 * that the whole thing lives in localStorage — see useCommunityStore for the
 * single seam where a real backend plugs in.
 */
export default function Community() {
  const { t } = useI18n();
  const store = useCommunityStore();
  const {
    joined,
    skippedJoin,
    identity,
    members,
    memberById,
    messages,
    reads,
    join,
    skipJoin,
    updateIdentity,
    sendMessage,
    toggleReaction,
    deleteMessage,
    markRead,
    clearSampleMessages,
    resetAll,
    MAX_BODY,
    connection,
    config,
    connect,
    disconnect,
  } = store;

  const [activeId, setActiveId] = useState('general');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [membersOpen, setMembersOpen] = useState(true);
  const [membersDrawer, setMembersDrawer] = useState(false);
  const [query, setQuery] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [identityOpen, setIdentityOpen] = useState(false);
  const [identityMode, setIdentityMode] = useState('join');
  const [infoOpen, setInfoOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [backendOpen, setBackendOpen] = useState(false);

  const channel = CHANNELS.find((c) => c.id === activeId) || CHANNELS[0];
  const channelMessages = useMemo(
    () => messages.filter((m) => m.channelId === activeId).sort((a, b) => a.ts - b.ts),
    [messages, activeId]
  );

  const visibleMessages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return channelMessages;
    return channelMessages.filter((m) => {
      const author = memberById(m.authorId).name.toLowerCase();
      return m.body.toLowerCase().includes(q) || author.includes(q);
    });
  }, [channelMessages, query, memberById]);

  const unread = useMemo(() => {
    const out = {};
    CHANNELS.forEach((c) => {
      const last = reads[c.id] || 0;
      out[c.id] = messages.filter(
        (m) => m.channelId === c.id && m.ts > last && m.authorId !== 'me'
      ).length;
    });
    return out;
  }, [messages, reads]);

  const groups = useMemo(
    () => CHANNEL_GROUPS.map((g) => ({ ...g, label: t(`comm.groups.${g.id}`) })),
    [t]
  );

  const onlineCount = members.filter((m) => m.status !== 'offline').length;
  const demoCount = messages.filter((m) => m.demo).length;

  // Opening a channel clears its unread badge.
  useEffect(() => {
    if (joined) markRead(activeId);
  }, [activeId, messages.length, joined, markRead]);

  useEffect(() => {
    setQuery('');
    setReplyTo(null);
  }, [activeId]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setSidebarOpen(false);
      setMembersDrawer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openIdentity = (mode = 'edit') => {
    setIdentityMode(mode);
    setIdentityOpen(true);
  };

  const toggleMembers = () => {
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    if (desktop) setMembersOpen((o) => !o);
    else setMembersDrawer((o) => !o);
  };

  // First visit: the sign-in page, with the language chooser on it.
  if (!joined && !skippedJoin) {
    return <SignIn onJoin={join} onBrowse={skipJoin} />;
  }

  return (
    <div className="relative w-full h-full flex overflow-hidden bg-space-black">
      {/* Channel rail — desktop */}
      <div className="hidden lg:flex h-full">
        <ChannelSidebar
          groups={groups}
          activeId={activeId}
          onSelect={(id) => { setActiveId(id); setSidebarOpen(false); }}
          unread={unread}
          identity={identity}
          joined={joined}
          onlineCount={onlineCount}
          onOpenSettings={() => openIdentity(joined ? 'edit' : 'join')}
          onOpenInfo={() => setInfoOpen(true)}
        />
      </div>

      {/* Channel rail — mobile drawer */}
      {sidebarOpen && (
        <div className="lg:hidden absolute inset-0 z-50 flex">
          <div className="absolute inset-0 bg-space-black/65" onClick={() => setSidebarOpen(false)} />
          <div className="relative h-full shadow-panel">
            <ChannelSidebar
              groups={groups}
              activeId={activeId}
              onSelect={(id) => { setActiveId(id); setSidebarOpen(false); }}
              unread={unread}
              identity={identity}
              joined={joined}
              onlineCount={onlineCount}
              onOpenSettings={() => { setSidebarOpen(false); openIdentity(joined ? 'edit' : 'join'); }}
              onOpenInfo={() => { setSidebarOpen(false); setInfoOpen(true); }}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Conversation */}
      <main className="flex-1 min-w-0 flex flex-col h-full">
        <header className="shrink-0 h-14 border-b border-gold/10 bg-space-navy/70 flex items-center gap-2 px-2 sm:px-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden w-9 h-9 rounded-lg text-slate-400 hover:text-gold-light hover:bg-white/5 flex items-center justify-center"
            aria-label={t('comm.about')}
          >
            ☰
          </button>

          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-gold text-lg leading-none">#</span>
            <span className="font-display text-[15px] text-slate-100 truncate">{channel.name}</span>
          </div>

          <div className="hidden md:block h-5 w-px bg-gold/15 mx-1" />
          <p className="hidden md:block text-[11px] text-slate-500 truncate flex-1">{channel.topic}</p>
          <div className="flex-1 md:hidden" />

          <div className="relative shrink-0">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('comm.search', { channel: channel.name })}
              className="w-28 sm:w-44 bg-space-panel/60 border border-space-border rounded-lg ps-3 pe-7 py-1.5 text-[12px] text-slate-200 placeholder-slate-600 focus:outline-none focus:border-gold/40"
            />
            <span className="absolute end-2 top-1/2 -translate-y-1/2 text-[11px] text-slate-500 pointer-events-none">
              {query ? '✕' : '⌕'}
            </span>
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute inset-0"
                aria-label={t('comm.close')}
              />
            )}
          </div>

          <button
            onClick={() => setBackendOpen(true)}
            className={`shrink-0 inline-flex items-center gap-1.5 h-7 px-2 rounded-full border text-[10px] transition ${
              !config
                ? 'text-slate-400 border-space-border bg-white/5 hover:text-slate-200'
                : connection.status === 'error'
                  ? 'text-red-300 border-red-500/30 bg-red-500/10'
                  : connection.status === 'ready'
                    ? 'text-[#5ce1a4] border-[#5ce1a4]/30 bg-[#5ce1a4]/10'
                    : 'text-gold-light border-gold/30 bg-gold/10'
            }`}
            title={t('live.title')}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            {!config
              ? t('live.pill.local')
              : connection.status === 'error'
                ? t('live.pill.error')
                : connection.status === 'ready'
                  ? t('live.pill.live')
                  : t('live.pill.connecting')}
          </button>

          <button
            onClick={toggleMembers}
            className="shrink-0 w-9 h-9 rounded-lg text-slate-400 hover:text-gold-light hover:bg-white/5 flex items-center justify-center"
            aria-label={t('comm.crew')}
            title={t('comm.crewCount', { online: onlineCount, total: members.length })}
          >
            👥
          </button>
        </header>

        {config && connection.status === 'ready' && connection.realtime !== 'subscribed' && (
          <div className="shrink-0 flex items-center gap-2 px-3 py-1.5 bg-gold/[0.08] border-b border-gold/20 text-[10px] text-gold-light">
            <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
            <span className="flex-1 truncate">{t('live.realtimeOff')}</span>
            <button onClick={() => setBackendOpen(true)} className="text-accent-cyan hover:underline shrink-0">
              {t('live.details')}
            </button>
          </div>
        )}

        {!config && !bannerDismissed && demoCount > 0 && (
          <div className="shrink-0 flex items-center gap-2 px-3 py-1.5 bg-accent-blue/[0.06] border-b border-accent-blue/15 text-[10px] text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0" />
            <span className="flex-1 truncate">{t('comm.banner')}</span>
            <button onClick={() => setBackendOpen(true)} className="text-accent-cyan hover:underline shrink-0">
              {t('live.connectShort')}
            </button>
            <button
              onClick={() => setBannerDismissed(true)}
              className="text-slate-500 hover:text-slate-200 shrink-0 px-1"
              aria-label={t('comm.close')}
            >
              ✕
            </button>
          </div>
        )}

        <MessageList
          messages={visibleMessages}
          memberById={memberById}
          channelName={channel.name}
          query={query}
          onReact={toggleReaction}
          onReply={(m) => setReplyTo(m)}
          onDelete={(id) => {
            deleteMessage(id);
            if (replyTo?.id === id) setReplyTo(null);
          }}
        />

        <Composer
          channelName={channel.name}
          joined={joined}
          onNeedName={() => openIdentity('join')}
          maxLength={MAX_BODY}
          replyTo={replyTo}
          replyAuthor={replyTo ? memberById(replyTo.authorId) : null}
          onCancelReply={() => setReplyTo(null)}
          onSend={(text) => {
            sendMessage(activeId, text, replyTo?.id || null);
            setReplyTo(null);
          }}
        />
      </main>

      {/* Crew rail — desktop */}
      {membersOpen && (
        <div className="hidden lg:flex h-full">
          <MemberList members={members} onOpenSettings={() => openIdentity('edit')} />
        </div>
      )}

      {/* Crew rail — mobile drawer */}
      {membersDrawer && (
        <div className="lg:hidden absolute inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-space-black/65" onClick={() => setMembersDrawer(false)} />
          <div className="relative h-full shadow-panel">
            <MemberList
              members={members}
              onOpenSettings={() => { setMembersDrawer(false); openIdentity('edit'); }}
              onClose={() => setMembersDrawer(false)}
            />
          </div>
        </div>
      )}

      <IdentityModal
        open={identityOpen}
        mode={identityMode}
        identity={identity}
        demoCount={demoCount}
        onJoin={join}
        onUpdate={updateIdentity}
        onClose={() => { setIdentityOpen(false); if (identityMode === 'join' && !joined) skipJoin(); }}
        onClearDemo={clearSampleMessages}
        onReset={() => { resetAll(); setIdentityOpen(false); }}
      />

      <InfoModal
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        onClearDemo={() => { clearSampleMessages(); setInfoOpen(false); }}
        onOpenBackend={() => { setInfoOpen(false); setBackendOpen(true); }}
        demoCount={demoCount}
        connection={connection}
        hasConfig={!!config}
      />

      <BackendPanel
        open={backendOpen}
        onClose={() => setBackendOpen(false)}
        connection={connection}
        config={config}
        onConnect={connect}
        onDisconnect={disconnect}
      />
    </div>
  );
}
