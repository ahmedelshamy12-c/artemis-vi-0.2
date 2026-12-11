/**
 * Small formatting helpers shared by the community UI.
 */

export function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function dayKey(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export function formatDay(ts, labels = {}) {
  const todayLabel = labels.today || 'Today';
  const yesterdayLabel = labels.yesterday || 'Yesterday';
  const d = new Date(ts);
  const now = new Date();
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);

  if (dayKey(d.getTime()) === dayKey(now.getTime())) return todayLabel;
  if (dayKey(d.getTime()) === dayKey(yesterday.getTime())) return yesterdayLabel;
  return d.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
}

export function relativeTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

const URL_RE = /(https?:\/\/[^\s<]+)/g;
const MENTION_RE = /(@[A-Za-z0-9_.-]{2,24})/g;

/**
 * Splits a message body into tokens so mentions and links can be styled
 * without ever touching innerHTML.
 */
export function tokenizeBody(body) {
  const tokens = [];
  const push = (text, kind) => {
    if (text) tokens.push({ text, kind });
  };

  body.split(URL_RE).forEach((chunk) => {
    if (!chunk) return;
    if (/^https?:\/\//.test(chunk)) {
      push(chunk, 'url');
      return;
    }
    chunk.split(MENTION_RE).forEach((part) => {
      if (!part) return;
      push(part, part.startsWith('@') && part.length > 2 ? 'mention' : 'text');
    });
  });

  return tokens;
}
