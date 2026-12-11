import { useEffect, useRef, useState } from 'react';
import { COMPOSER_EMOJI } from '../../community/communityData';
import { useI18n } from '../../i18n';

/**
 * Composer
 * Message box with Enter-to-send, Shift+Enter for a new line, an emoji tray,
 * and a reply preview bar. Sending requires a display name — the guest bar
 * below the input opens the profile modal instead of silently dropping text.
 */
export default function Composer({
  channelName,
  onSend,
  replyTo,
  replyAuthor,
  onCancelReply,
  joined,
  onNeedName,
  maxLength = 2000,
}) {
  const { t } = useI18n();
  const [value, setValue] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    setValue('');
    setShowEmoji(false);
  }, [channelName]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
  }, [value]);

  useEffect(() => {
    if (replyTo) textareaRef.current?.focus();
  }, [replyTo]);

  const submit = () => {
    if (!joined) {
      onNeedName();
      return;
    }
    if (!value.trim()) return;
    onSend(value);
    setValue('');
    setShowEmoji(false);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const insertEmoji = (emoji) => {
    setValue((v) => `${v}${emoji}`);
    textareaRef.current?.focus();
  };

  return (
    <div className="border-t border-gold/10 bg-space-navy/70 px-3 sm:px-5 py-3">
      {replyTo && (
        <div className="mb-2 flex items-center gap-2 text-[11px] text-slate-400 bg-space-deep/70 border border-space-border rounded-md px-2.5 py-1.5">
          <span className="text-gold/70">Replying to</span>
          <span className="font-semibold" style={{ color: replyAuthor?.color || '#a7b4d0' }}>
            {replyAuthor?.name || 'message'}
          </span>
          <span dir="auto" className="truncate flex-1 opacity-70">
            {replyTo.body.replace(/\s+/g, ' ').slice(0, 80)}
          </span>
          <button onClick={onCancelReply} className="text-slate-500 hover:text-slate-200 px-1" aria-label="Cancel reply">
            ✕
          </button>
        </div>
      )}

      {showEmoji && (
        <div className="mb-2 grid grid-cols-9 gap-1 rounded-lg bg-space-panel border border-gold/20 p-2 w-full max-w-[320px]">
          {COMPOSER_EMOJI.map((emoji) => (
            <button
              key={emoji}
              onClick={() => insertEmoji(emoji)}
              className="text-lg hover:scale-125 transition-transform py-0.5"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-end gap-2 rounded-xl bg-space-panel/70 border border-space-border focus-within:border-gold/40 transition px-2 py-1.5">
        <button
          onClick={() => setShowEmoji((s) => !s)}
          className={`shrink-0 w-8 h-8 rounded-lg text-base transition ${
            showEmoji ? 'bg-gold/15 text-gold-light' : 'text-slate-400 hover:text-gold-light hover:bg-white/5'
          }`}
          title="Emoji"
          aria-label="Emoji picker"
        >
          😊
        </button>

        <textarea
          ref={textareaRef}
          rows={1}
          dir="auto"
          value={value}
          onChange={(e) => setValue(e.target.value.slice(0, maxLength))}
          onKeyDown={onKeyDown}
          placeholder={
            joined
              ? t('comm.message', { channel: channelName })
              : t('comm.messageGuest', { channel: channelName })
          }
          className="flex-1 bg-transparent resize-none outline-none text-[14px] text-slate-100 placeholder-slate-500 py-1.5 leading-relaxed max-h-[168px]"
        />

        {value.length > maxLength - 200 && (
          <span className={`text-[10px] pb-2 ${value.length > maxLength - 20 ? 'text-red-400' : 'text-slate-500'}`}>
            {maxLength - value.length}
          </span>
        )}

        <button
          onClick={submit}
          disabled={!value.trim()}
          className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition bg-gradient-to-r from-gold to-gold-light text-space-black disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.04]"
          title={t('comm.send')}
          aria-label={t('comm.send')}
        >
          ➤
        </button>
      </div>

      <div className="flex items-center justify-between mt-1.5 px-1">
        <p className="text-[10px] text-slate-600">{t('comm.hint')}</p>
        {!joined && (
          <button onClick={onNeedName} className="text-[10px] text-accent-cyan hover:underline">
            {t('comm.chooseName')}
          </button>
        )}
      </div>
    </div>
  );
}
