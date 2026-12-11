import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { buildSeedMessages, MEMBERS, AVATAR_COLORS } from './communityData';
import {
  MESSAGES_TABLE,
  loadSupabaseConfig,
  saveSupabaseConfig,
  clearSupabaseConfig,
  envSupabaseConfig,
  fetchRuntimeConfig,
} from './supabaseConfig';

/**
 * useCommunityStore
 * All community state in one place: identity, messages, reactions, replies
 * and read markers.
 *
 * Two modes behind one API:
 *
 *  - LOCAL (default): messages live in localStorage under
 *    `artemisvi-community-v1` and sync across tabs of the same browser.
 *  - LIVE (when a Supabase project URL + anon key are saved): messages live in
 *    the `artemis_messages` table and arrive over Supabase Realtime, so people
 *    on different devices share the same rooms. Identity, avatar colour and
 *    read markers still stay in this browser — they are yours, not the
 *    server's.
 *
 * The UI does not know which mode it is in; it reads `connection` for the
 * status pill and the banner.
 */

const STORAGE_KEY = 'artemisvi-community-v1';
const AUTHOR_ID_KEY = 'artemisvi-author-id';
const MAX_BODY = 2000;
const FETCH_LIMIT = 500;

function freshState() {
  return {
    version: 1,
    joined: false,
    skippedJoin: false,
    identity: { id: 'me', name: '', color: AVATAR_COLORS[1] },
    messages: buildSeedMessages(),
    reads: {},
  };
}

function loadState() {
  if (typeof window === 'undefined') return freshState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.messages)) return freshState();
    return {
      ...freshState(),
      ...parsed,
      identity: { ...freshState().identity, ...(parsed.identity || {}) },
      reads: parsed.reads || {},
    };
  } catch {
    return freshState();
  }
}

function makeId() {
  return `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/** A stable id for this browser, so "delete my message" works across reloads. */
function localAuthorId() {
  if (typeof window === 'undefined') return 'local-author';
  try {
    let id = window.localStorage.getItem(AUTHOR_ID_KEY);
    if (!id) {
      id = window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : `u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem(AUTHOR_ID_KEY, id);
    }
    return id;
  } catch {
    return 'local-author';
  }
}

/* ---------- row <-> UI shape ---------- */

function mapReactionsFromRow(raw, myId) {
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  Object.keys(raw).forEach((emoji) => {
    const ids = Array.isArray(raw[emoji]) ? raw[emoji] : [];
    if (ids.length) out[emoji] = ids.map((id) => (id === myId ? 'me' : id));
  });
  return out;
}

function mapReactionsToRow(uiReactions, myId) {
  const out = {};
  Object.keys(uiReactions || {}).forEach((emoji) => {
    const ids = (uiReactions[emoji] || []).map((id) => (id === 'me' ? myId : id));
    if (ids.length) out[emoji] = ids;
  });
  return out;
}

function mapRow(row, myId) {
  if (!row) return null;
  return {
    id: row.id,
    channelId: row.channel_id,
    authorId: row.author_id === myId ? 'me' : row.author_id,
    authorName: row.author_name || 'Crew',
    authorColor: row.author_color || null,
    body: row.body || '',
    ts: Date.parse(row.created_at) || Date.now(),
    reactions: mapReactionsFromRow(row.reactions, myId),
    replyTo: row.reply_to || null,
    demo: false,
  };
}

/** Merge by id (an insert echoes back over Realtime after the REST reply). */
function mergeRows(prev, rows) {
  const byId = new Map(prev.map((m) => [m.id, m]));
  rows.forEach((row) => {
    if (!row || !row.id) return;
    byId.set(row.id, { ...(byId.get(row.id) || {}), ...row });
  });
  return Array.from(byId.values()).sort((a, b) => a.ts - b.ts);
}

export function useCommunityStore() {
  const [state, setState] = useState(loadState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const [config, setConfig] = useState(() => loadSupabaseConfig() || envSupabaseConfig());
  const [forcedLocal, setForcedLocal] = useState(false);
  const [remoteMessages, setRemoteMessages] = useState([]);
  const remoteMessagesRef = useRef(remoteMessages);
  remoteMessagesRef.current = remoteMessages;

  const [connection, setConnection] = useState(() =>
    config
      ? { status: 'connecting', realtime: 'connecting', error: '' }
      : { status: 'local', realtime: 'idle', error: '' }
  );
  const authorIdRef = useRef(null);
  if (!authorIdRef.current) authorIdRef.current = localAuthorId();

  const clientRef = useRef(null);
  const remote = !!config;
  const remoteRef = useRef(remote);
  remoteRef.current = remote;

  const noteError = useCallback((message) => {
    setConnection((c) => ({ ...c, error: String(message || 'Something went wrong') }));
  }, []);

  /* ---------- local mode persistence ---------- */

  useEffect(() => {
    if (remote) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked — the UI keeps working in memory */
    }
  }, [state, remote]);

  // Keep two tabs of the same browser in step (local mode only).
  useEffect(() => {
    if (remote) return;
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        const next = JSON.parse(e.newValue);
        if (next && next.version === 1 && Array.isArray(next.messages)) setState(next);
      } catch {
        /* ignore malformed writes */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [remote]);

  // No saved values? Try the published supabase.config.json next to index.html.
  useEffect(() => {
    if (config || forcedLocal) return undefined;
    let alive = true;
    fetchRuntimeConfig().then((runtime) => {
      if (alive && runtime) setConfig(runtime);
    });
    return () => {
      alive = false;
    };
  }, [config, forcedLocal]);

  /* ---------- live mode: load + subscribe ---------- */

  useEffect(() => {
    if (!config) {
      setRemoteMessages([]);
      setConnection({ status: 'local', realtime: 'idle', error: '' });
      clientRef.current = null;
      return undefined;
    }

    let cancelled = false;
    let client = null;
    let channel = null;
    setConnection({ status: 'connecting', realtime: 'connecting', error: '' });

    try {
      client = createClient(config.url, config.key, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
        realtime: { params: { eventsPerSecond: 10 } },
      });
    } catch (err) {
      setConnection({ status: 'error', realtime: 'idle', error: err?.message || 'Could not start the Supabase client' });
      return undefined;
    }
    clientRef.current = client;

    const myId = authorIdRef.current;

    const load = async () => {
      const { data, error } = await client
        .from(MESSAGES_TABLE)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(FETCH_LIMIT);
      if (cancelled) return;
      if (error) {
        setConnection({ status: 'error', realtime: 'idle', error: error.message });
        return;
      }
      const rows = (data || []).map((row) => mapRow(row, myId)).filter(Boolean);
      setRemoteMessages(rows.sort((a, b) => a.ts - b.ts));
      setConnection((c) => ({ ...c, status: 'ready', error: '' }));
    };

    load();

    channel = client
      .channel('artemisvi-messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: MESSAGES_TABLE }, (payload) => {
        const row = mapRow(payload.new, myId);
        if (row) setRemoteMessages((prev) => mergeRows(prev, [row]));
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: MESSAGES_TABLE }, (payload) => {
        const row = mapRow(payload.new, myId);
        if (row) setRemoteMessages((prev) => mergeRows(prev, [row]));
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: MESSAGES_TABLE }, (payload) => {
        const gone = payload.old?.id;
        if (!gone) return;
        setRemoteMessages((prev) => prev.filter((m) => m.id !== gone));
      })
      .subscribe((status, err) => {
        if (cancelled) return;
        if (status === 'SUBSCRIBED') {
          setConnection((c) => ({ ...c, realtime: 'subscribed' }));
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setConnection((c) => ({
            ...c,
            realtime: 'error',
            error: c.status === 'ready'
              ? 'Realtime is not connected: messages save, but they will not appear live. Check that the last SQL block ran.'
              : (err?.message || 'Realtime connection failed'),
          }));
        }
      });

    return () => {
      cancelled = true;
      try {
        if (channel) client.removeChannel(channel);
      } catch {
        /* ignore */
      }
      try {
        client.realtime.disconnect();
      } catch {
        /* ignore */
      }
      clientRef.current = null;
    };
  }, [config?.url, config?.key]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- connection control ---------- */

  const connect = useCallback((url, key) => {
    const saved = saveSupabaseConfig({ url, key });
    setConfig(saved);
    return saved;
  }, []);

  const disconnect = useCallback(() => {
    clearSupabaseConfig();
    setForcedLocal(true);
    setConfig(null);
  }, []);

  /* ---------- members ---------- */

  const messages = remote ? remoteMessages : state.messages;
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  const members = useMemo(() => {
    const me = state.identity.name
      ? [
          {
            id: 'me',
            name: state.identity.name,
            role: 'crew',
            status: 'online',
            title: 'You',
            color: state.identity.color,
          },
        ]
      : [];

    if (!remote) return [...MEMBERS, ...me];

    // Live mode: the crew list is the people who have actually spoken here.
    const seen = new Set();
    const people = [];
    messages.forEach((m) => {
      if (!m.authorId || m.authorId === 'me' || seen.has(m.authorId)) return;
      seen.add(m.authorId);
      people.push({
        id: m.authorId,
        name: m.authorName || 'Crew',
        role: 'crew',
        status: 'online',
        title: 'Explorer',
        color: m.authorColor || '#a7b4d0',
      });
    });
    return [...people, ...me];
  }, [state.identity, messages, remote]);

  const memberById = useCallback(
    (id) => members.find((m) => m.id === id) || { id, name: 'Unknown', role: 'crew', status: 'offline' },
    [members]
  );

  /* ---------- identity ---------- */

  const join = useCallback((name, color) => {
    const clean = String(name || '').trim().slice(0, 24);
    if (!clean) return;
    setState((s) => ({
      ...s,
      joined: true,
      skippedJoin: false,
      identity: { ...s.identity, name: clean, color: color || s.identity.color },
    }));
  }, []);

  /** "Just look around" on the sign-in page: browse without a name. */
  const skipJoin = useCallback(() => {
    setState((s) => (s.joined ? s : { ...s, skippedJoin: true }));
  }, []);

  const updateIdentity = useCallback((patch) => {
    setState((s) => ({
      ...s,
      identity: {
        ...s.identity,
        ...patch,
        name: patch.name !== undefined ? String(patch.name).trim().slice(0, 24) : s.identity.name,
      },
    }));
  }, []);

  /* ---------- messages ---------- */

  const sendMessage = useCallback(
    (channelId, body, replyTo = null) => {
      const text = String(body || '').replace(/\s+$/, '');
      if (!text) return null;
      const identity = stateRef.current.identity;
      if (!identity.name) return null;
      const safe = text.slice(0, MAX_BODY);

      if (!remoteRef.current) {
        const message = {
          id: makeId(),
          channelId,
          authorId: 'me',
          body: safe,
          ts: Date.now(),
          reactions: {},
          replyTo: replyTo || null,
          demo: false,
        };
        setState((s) => ({
          ...s,
          messages: [...s.messages, message],
          reads: { ...s.reads, [channelId]: message.ts },
        }));
        return message;
      }

      const client = clientRef.current;
      if (!client) {
        noteError('Not connected to Supabase yet.');
        return null;
      }
      const myId = authorIdRef.current;
      const row = {
        channel_id: channelId,
        author_id: myId,
        author_name: identity.name,
        author_color: identity.color,
        body: safe,
        reply_to: replyTo || null,
      };
      client
        .from(MESSAGES_TABLE)
        .insert(row)
        .select()
        .single()
        .then(({ data, error }) => {
          if (error) {
            noteError(`Could not send: ${error.message}`);
            return;
          }
          const mapped = mapRow(data, myId);
          if (mapped) setRemoteMessages((prev) => mergeRows(prev, [mapped]));
          setConnection((c) => (c.error ? { ...c, error: '' } : c));
        });
      return row;
    },
    [noteError]
  );

  const toggleReaction = useCallback(
    (messageId, emoji) => {
      if (!remoteRef.current) {
        setState((s) => ({
          ...s,
          messages: s.messages.map((msg) => {
            if (msg.id !== messageId) return msg;
            const reactions = { ...(msg.reactions || {}) };
            const current = reactions[emoji] || [];
            const has = current.includes('me');
            reactions[emoji] = has ? current.filter((id) => id !== 'me') : [...current, 'me'];
            if (reactions[emoji].length === 0) delete reactions[emoji];
            return { ...msg, reactions };
          }),
        }));
        return;
      }

      const client = clientRef.current;
      const message = remoteMessagesRef.current.find((m) => m.id === messageId);
      if (!client || !message) return;
      const myId = authorIdRef.current;
      const reactions = { ...(message.reactions || {}) };
      const current = reactions[emoji] || [];
      const has = current.includes('me');
      reactions[emoji] = has ? current.filter((id) => id !== 'me') : [...current, 'me'];
      if (reactions[emoji].length === 0) delete reactions[emoji];

      setRemoteMessages((prev) => prev.map((m) => (m.id === messageId ? { ...m, reactions } : m)));
      client
        .from(MESSAGES_TABLE)
        .update({ reactions: mapReactionsToRow(reactions, myId) })
        .eq('id', messageId)
        .then(({ error }) => {
          if (error) noteError(`Could not save the reaction: ${error.message}`);
        });
    },
    [noteError]
  );

  const deleteMessage = useCallback(
    (messageId) => {
      if (!remoteRef.current) {
        setState((s) => ({
          ...s,
          messages: s.messages.filter((m) => !(m.id === messageId && m.authorId === 'me')),
        }));
        return;
      }
      const client = clientRef.current;
      if (!client) return;
      setRemoteMessages((prev) => prev.filter((m) => m.id !== messageId));
      client
        .from(MESSAGES_TABLE)
        .delete()
        .eq('id', messageId)
        .eq('author_id', authorIdRef.current)
        .then(({ error }) => {
          if (error) noteError(`Could not delete: ${error.message}`);
        });
    },
    [noteError]
  );

  const markRead = useCallback((channelId) => {
    setState((s) => {
      const latest = messagesRef.current
        .filter((m) => m.channelId === channelId)
        .reduce((max, m) => Math.max(max, m.ts), 0);
      if ((s.reads[channelId] || 0) >= latest) return s;
      return { ...s, reads: { ...s.reads, [channelId]: latest } };
    });
  }, []);

  const clearSampleMessages = useCallback(() => {
    if (remoteRef.current) return; // nothing demo in live mode
    setState((s) => ({ ...s, messages: s.messages.filter((m) => !m.demo) }));
  }, []);

  const resetAll = useCallback(() => {
    // In live mode only the local profile is reset — the shared room belongs
    // to everyone, so the app never deletes other people's messages.
    setState((s) => ({ ...freshState(), messages: remoteRef.current ? [] : freshState().messages, joined: s.joined, identity: s.identity }));
  }, []);

  return {
    state,
    identity: state.identity,
    joined: state.joined,
    skippedJoin: state.skippedJoin,
    members,
    memberById,
    messages,
    reads: state.reads,
    connection,
    config,
    connect,
    disconnect,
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
  };
}
