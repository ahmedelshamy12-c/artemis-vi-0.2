import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Contact
 * A simple contact form. It's presentational only for now (no backend is
 * wired up) — submitting shows a friendly confirmation. To actually send
 * these messages somewhere, wire handleSubmit to an email service (e.g.
 * Formspree, EmailJS) or your own API endpoint.
 */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to a real email service or API endpoint.
    setSent(true);
  };

  const inputClass =
    'w-full bg-space-panel/60 border border-space-border rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/50 transition';

  return (
    <div className="relative w-full min-h-full overflow-y-auto">
      <div className="relative z-10 max-w-xl mx-auto px-6 py-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 space-y-2"
        >
          <h1 className="font-display text-3xl shimmer-text tracking-wide">Contact Us</h1>
          <p className="text-sm text-slate-400">
            Questions about the project, the data, or the NASA Space Apps Challenge submission?
            Send us a message.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-panel rounded-2xl p-6 sm:p-8 border border-gold/15"
        >
          {sent ? (
            <div className="text-center py-8 space-y-2">
              <div className="text-3xl">✅</div>
              <p className="text-gold-light font-display">Message sent — thank you!</p>
              <p className="text-xs text-slate-500">We'll get back to you as soon as we can.</p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}
                className="mt-4 text-xs text-slate-400 hover:text-gold-light underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-gold to-gold-light text-space-black font-display tracking-wide shadow-glow-gold hover:scale-[1.01] transition-transform"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
