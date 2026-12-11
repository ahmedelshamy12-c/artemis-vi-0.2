import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Avatar from './Avatar';
import { ROLES, QUICK_REACTIONS } from '../../community/communityData';
import { formatTime, formatDay, dayKey, tokenizeBody } from '../../community/format';
import { useI18n } from '../../i18n';

const GROUP_WINDOW_MS = 5 * 60 * 1000;

/**
 * Direction of the first strong character in a message, so the reaction bar
 * sits under the start of the text: right for an Arabic message, left for an
 * English one. (dir="auto" on a wrapper does not look inside the <p> that
 * carries the body.)
 */
const RTL_CHARS = /[\u0591-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
function bodyDir(text) {
  const match = String(text || '').match(/[A-Za-z\u0591-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/);
  return match && RTL_CHARS.test(match[0]) ? 'rtl' : 'ltr';
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Message body: mentions, links, and search hits — never innerHTML. */
function Body({ body, query }) {
  const tokens = useMemo(() => tokenizeBody(body), [body]);

  if (query && query.trim().length > 1) {
    const re = new RegExp(`(${escapeRegExp(query.trim())})`, 'ig');
    return (
      <p dir="auto" className="text-[14px] leading-relaxed text-slate-200 whitespace-pre-wrap break-words">
        {body.split(re).map((part, i) =>
          part.toLowerCase() === query.trim().toLowerCase() ? (
            <mark key={i} className="bg-gold/30 text-gold-light rounded px-0.5">{part}</mark>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </p>
    );
  }

  return (
    <p dir="auto" className="text-[14px] leading-relaxed text-slate-200 whitespace-pre-wrap break-words">
      {tokens.map((t, i) => {
        if (t.kind === 'url') {
          return (
            <a
              key={i}
              href={t.text}
              target="_blank"
              rel="noreferrer"
              className="text-accent-cyan hover:underline break-all"
            >
              {t.text}
            </a>
          );
        }
        if (t.kind === 'mention') {
          return (
            <span key={i} className="text-accent-cyan bg-accent-blue/15 rounded px-1">
              {t.text}
            </span>
          );
        }
        return <span key={i}>{t.text}</span>;
      })}
    </p>
  );
}

function ReactionBar({ reactions, onToggle, memberById }) {
  const entries = Object.entries(reactions || {});
  if (!entries.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5 mt-1.5">
      {entries.map(([emoji, ids]) => {
        const mine = ids.includes('me');
        return (
          <button
            key={emoji}
            onClick={() => onToggle(emoji)}
            title={ids.map((id) => memberById(id).name).join(', ')}
            className={`flex items-center gap-1 px-2 py-[3px] rounded-md text-[12px] border transition ${
              mine
                ? 'bg-gold/[0.14] border-gold/50 text-gold-light'
                : 'bg-space-deep/70 border-space-border text-slate-300 hover:border-gold/40'
            }`}
          >
            <span>{emoji}</span>
            <span className="text-[11px]">{ids.length}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * MessageList
 * Scrollable conversation with day dividers, author grouping, hover actions
 * (react / reply / delete), reply quotes, and jump-to-message.
 */
export default function MessageList({
  messages,
  memberById,
  identity,
  channelName,
  query,
  onReact,
  onReply,
  onDelete,
  replyToId,
}) {
  const { t } = useI18n();
  const scrollRef = useRef(null);
  const bottomRef = useRef(null);
  const [pickerFor, setPickerFor] = useState(null);
  const [highlightId, setHighlightId] = useState(null);
  const stickToBottom = useRef(true);

  // Track whether the reader is near the bottom, so new messages only
  // auto-scroll when they are not reading history.
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  };

  useLayoutEffect(() => {
    if (stickToBottom.current) {
      bottomRef.current?.scrollIntoView({ block: 'end' });
    }
  }, [messages.length, channelName]);

  useEffect(() => {
    setPickerFor(null);
  }, [channelName]);

  const jumpTo = (id) => {
    const el = document.getElementById(`msg-${id}`);
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    setHighlightId(id);
    window.setTimeout(() => setHighlightId((cur) => (cur === id ? null : cur)), 1400);
  };

  const rows = useMemo(() => {
    const out = [];
    let prev = null;
    messages.forEach((m) => {
      const newDay = !prev || dayKey(prev.ts) !== dayKey(m.ts);
      const grouped =
        !newDay &&
        prev &&
        prev.authorId === m.authorId &&
        m.ts - prev.ts < GROUP_WINDOW_MS &&
        !m.replyTo;
      out.push({ message: m, newDay, grouped });
      prev = m;
    });
    return out;
  }, [messages]);

  return (
    <div
      ref={scrollRef}
      onScroll={onScroll}
      className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-5 py-4"
    >
      {query && (
        <div className="mb-3 text-[11px] text-slate-500">
          {messages.length === 0
            ? t('comm.noResults', { q: query, channel: channelName })
            : t('comm.results', { n: messages.length, q: query })}
        </div>
      )}

      {rows.map(({ message: m, newDay, grouped }) => {
        const author = memberById(m.authorId);
        const roleColor = author.color || ROLES[author.role]?.color || '#a7b4d0';
        const mine = m.authorId === 'me';
        const parent = m.replyTo ? messages.find((x) => x.id === m.replyTo) : null;
        const parentAuthor = parent ? memberById(parent.authorId) : null;

        return (
          <div key={m.id}>
            {newDay && (
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  {formatDay(m.ts, { today: t('comm.today'), yesterday: t('comm.yesterday') })}
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
              </div>
            )}

            <div
              id={`msg-${m.id}`}
              className={`group relative flex gap-3 rounded-lg px-2 py-1 transition-colors ${
                highlightId === m.id ? 'bg-gold/[0.08]' : 'hover:bg-white/[0.03]'
              } ${grouped ? 'mt-0' : 'mt-3'}`}
            >
              {grouped ? (
                <div className="w-9 shrink-0 pt-1 text-right">
                  <span dir="ltr" className="text-[10px] text-slate-600 opacity-0 group-hover:opacity-100">
                    {formatTime(m.ts)}
                  </span>
                </div>
              ) : (
                <Avatar member={author} size={36} className="mt-0.5" />
              )}

              <div className="min-w-0 flex-1">
                {!grouped && (
                  <div className="flex items-baseline gap-2 flex-wrap min-w-0">
                    <span className="font-display text-[13px] truncate max-w-[12rem]" style={{ color: roleColor }}>
                      {author.name}
                    </span>
                    {author.role === 'lead' && (
                      <span className="text-[9px] uppercase tracking-wider px-1.5 py-[1px] rounded bg-gold/15 text-gold border border-gold/30">
                        {t('comm.leadBadge')}
                      </span>
                    )}
                    {mine && (
                      <span className="text-[9px] uppercase tracking-wider px-1.5 py-[1px] rounded bg-accent-blue/15 text-accent-cyan border border-accent-blue/30">
                        you
                      </span>
                    )}
                    <span dir="ltr" className="text-[10px] text-slate-500">{formatTime(m.ts)}</span>
                  </div>
                )}

                {parent && (
                  <button
                    onClick={() => jumpTo(parent.id)}
                    className="mt-1 mb-1 flex items-center gap-1.5 text-[11px] text-slate-500 hover:text-slate-300 max-w-full"
                  >
                    <span className="text-gold/60">↳</span>
                    <span className="font-semibold" style={{ color: parentAuthor?.color || '#a7b4d0' }}>
                      {parentAuthor?.name || 'Unknown'}
                    </span>
                    <span dir="auto" className="min-w-0 truncate opacity-80">
                      {parent.body.replace(/\s+/g, ' ').slice(0, 70)}
                    </span>
                  </button>
                )}

                <div dir={bodyDir(m.body)}>
                  <Body body={m.body} query={query} />
                  <ReactionBar
                    reactions={m.reactions}
                    memberById={memberById}
                    onToggle={(emoji) => onReact(m.id, emoji)}
                  />
                </div>
              </div>

              {/* Hover actions */}
              <div className="absolute -top-3 end-2 hidden group-hover:flex items-center gap-0.5 rounded-md bg-space-panel border border-space-border shadow-panel px-1 py-0.5 z-10">
                <button
                  onClick={() => setPickerFor((cur) => (cur === m.id ? null : m.id))}
                  className="px-1.5 py-0.5 text-[13px] hover:bg-white/10 rounded"
                  title={t('comm.react')}
                >
                  😊
                </button>
                <button
                  onClick={() => onReply(m)}
                  className="px-1.5 py-0.5 text-[13px] hover:bg-white/10 rounded"
                  title={t('comm.reply')}
                >
                  ↩
                </button>
                {mine && (
                  <button
                    onClick={() => onDelete(m.id)}
                    className="px-1.5 py-0.5 text-[13px] text-slate-400 hover:text-red-400 hover:bg-white/10 rounded"
                    title={t('comm.remove')}
                  >
                    🗑
                  </button>
                )}
              </div>

              {pickerFor === m.id && (
                <div className="absolute -top-12 end-2 z-20 flex items-center gap-1 rounded-lg bg-space-panel border border-gold/25 shadow-panel px-2 py-1.5">
                  {QUICK_REACTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => { onReact(m.id, emoji); setPickerFor(null); }}
                      className="text-base hover:scale-125 transition-transform px-0.5"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {!messages.length && !query && (
        <div className="h-full flex flex-col items-center justify-center text-center gap-2 py-16">
          <div className="text-4xl">🛰️</div>
          <p className="font-display text-gold-light">
            {t('comm.emptyTitle', { channel: channelName })}
          </p>
          <p className="text-xs text-slate-500 max-w-xs">{t('comm.emptyText')}</p>
        </div>
      )}

      <div ref={bottomRef} className="h-2" />
    </div>
  );
}
