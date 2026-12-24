import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionShell } from './SectionShell';

const MAX_MESSAGE_LENGTH = 1000;

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'error' | 'success' | 'mailto';
    text: string;
  }>({ type: 'idle', text: '' });

  const openMailtoFallback = (
    trimmedName: string,
    trimmedEmail: string,
    trimmedMessage: string
  ) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'mailto',
      text: `Direct delivery could not be reached, so your email client was opened to send this message to ${profile.email}.`,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus({
        type: 'error',
        text: 'Please write a message of at least 10 characters.',
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `Portfolio Inquiry from ${trimmedName}`,
          _replyto: trimmedEmail,
          _template: 'table',
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: string | boolean }
        | null;

      if (
        response.ok &&
        data &&
        (data.success === true || data.success === 'true')
      ) {
        setName('');
        setEmail('');
        setMessage('');
        setStatus({
          type: 'success',
          text: `Your message has been sent to ${profile.email}.`,
        });
      } else {
        openMailtoFallback(trimmedName, trimmedEmail, trimmedMessage);
      }
    } catch {
      openMailtoFallback(trimmedName, trimmedEmail, trimmedMessage);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SectionShell
      id="contact"
      sectionNumber="07"
      label="GET IN TOUCH"
      heading={
        <>
          Let&apos;s build{' '}
          <em className="italic text-[var(--accent)]">something.</em>
        </>
      }
    >
      <div className="space-y-6">
        {/* Email Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="surface-card rounded-[20px] p-7 sm:p-9"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            SAY HELLO
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-3 inline-flex max-w-full flex-wrap items-center gap-3 break-all font-serif text-2xl font-normal tracking-tight text-[var(--accent)] transition-opacity hover:opacity-90 sm:text-3xl md:text-4xl"
          >
            <span>{profile.email}</span>
            <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-7 sm:w-7" />
          </a>
        </motion.div>

        {/* Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="surface-card rounded-[20px] p-7 sm:p-9"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
            <span className="h-[1px] w-6 bg-[var(--accent)]" />
            <span>OR DROP A MESSAGE</span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                >
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status.type !== 'idle') setStatus({ type: 'idle', text: '' });
                  }}
                  placeholder="Your name"
                  className="mt-2.5 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-input)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status.type !== 'idle') setStatus({ type: 'idle', text: '' });
                  }}
                  placeholder="you@example.com"
                  className="mt-2.5 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-input)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={MAX_MESSAGE_LENGTH}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status.type !== 'idle') setStatus({ type: 'idle', text: '' });
                }}
                placeholder="Tell me about the role, project, or idea..."
                className="mt-2.5 w-full resize-y rounded-xl border border-[var(--border-card)] bg-[var(--bg-input)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
              />
              <div className="mt-2 text-right font-mono text-[11px] text-[var(--text-muted)]">
                {message.length}/{MAX_MESSAGE_LENGTH}
              </div>
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
                  status.type === 'error'
                    ? 'border-red-500/40 bg-red-500/10 text-red-400'
                    : 'border-[var(--accent)]/40 bg-[var(--glow-blue)] text-[var(--text-primary)]'
                }`}
              >
                {status.type === 'error' ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSending}
              style={{ boxShadow: 'var(--btn-primary-shadow)' }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-7 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-contrast)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-strong)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span>{isSending ? 'SENDING...' : 'SEND MESSAGE'}</span>
              {isSending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </SectionShell>
  );
}
