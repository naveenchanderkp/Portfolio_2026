import { useState } from 'react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { Reveal } from '../common/Reveal.jsx';
import { PremiumCard } from '../common/PremiumCard.jsx';
import { PROFILE } from '../../data/profile.js';

const initial = { name: '', email: '', subject: '', message: '' };

function validate(form) {
  const errs = {};
  if (!form.name.trim() || form.name.trim().length < 2) {
    errs.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errs.email = 'Please enter a valid email.';
  }
  if (form.message.trim().length < 10) {
    errs.message = 'Message should be at least 10 characters.';
  }
  return errs;
}

/** Opens the user’s email client — no server or database required. */
function buildMailto(form) {
  const subj =
    form.subject.trim() ||
    `Portfolio: message from ${form.name.trim()}`;
  const subject = encodeURIComponent(subj);
  const body = encodeURIComponent(
    `From: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`
  );
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

export function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function onSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast.error('Please fix the highlighted fields.');
      return;
    }

    window.location.href = buildMailto(form);
    toast.success('Opening your email app…');
    setForm(initial);
    setErrors({});
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-stone-200/80 bg-[#fafaf9] py-20 dark:border-zinc-800/80 dark:bg-zinc-950 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Contact
          </h2>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Let&apos;s build something solid
          </p>
          <p className="mt-4 max-w-md text-zinc-600 dark:text-zinc-400">
            Send a note via your email app — no backend; your message opens in {PROFILE.email}.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
            <li>
              <span className="font-medium text-zinc-500 dark:text-zinc-500">Email </span>
              <a
                className="font-semibold text-brand hover:underline"
                href={`mailto:${PROFILE.email}`}
              >
                {PROFILE.email}
              </a>
            </li>
            <li>
              <span className="font-medium text-zinc-500 dark:text-zinc-500">Phone </span>
              <a
                className="font-semibold text-brand hover:underline"
                href={`tel:+91${PROFILE.phone}`}
              >
                +91 {PROFILE.phone}
              </a>
            </li>
            <li>
              <span className="font-medium text-zinc-500 dark:text-zinc-500">Location </span>
              {PROFILE.location}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <PremiumCard variant="frost" className="!p-0">
            <motion.form
              onSubmit={onSubmit}
              className="p-6 sm:p-8"
            >
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Name
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                autoComplete="name"
                className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 outline-none ring-brand/25 transition focus:ring-4 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
              />
              {errors.name && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>}
            </label>

            <label className="mt-4 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                autoComplete="email"
                className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 outline-none ring-brand/25 transition focus:ring-4 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
              )}
            </label>

            <label className="mt-4 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Subject <span className="text-zinc-400">(optional)</span>
              <input
                name="subject"
                value={form.subject}
                onChange={onChange}
                className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 outline-none ring-brand/25 transition focus:ring-4 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
              />
            </label>

            <label className="mt-4 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Message
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={onChange}
                className="mt-1 w-full resize-y rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 outline-none ring-brand/25 transition focus:ring-4 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
              )}
            </label>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 w-full rounded-full bg-brand py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(0,123,255,0.35)] transition hover:bg-brand-hover"
            >
              Open in email app
            </motion.button>
          </motion.form>
          </PremiumCard>
        </Reveal>
      </div>

        <Reveal delay={0.12} className="mt-16">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-gradient-to-br from-white via-[#f7f5f2] to-brand/[0.06] p-8 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.03] dark:border-zinc-700/70 dark:from-zinc-900/95 dark:via-zinc-950 dark:to-brand/[0.12] dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] dark:ring-white/[0.06] sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl dark:bg-brand/20"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl dark:bg-teal-500/15"
            />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                After you reach out
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-2xl">
                A clear, professional next step
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                I read every message. You&apos;ll get a thoughtful reply — usually within one business day — with
                availability and how we might work together.
              </p>
              <div className="mt-8 grid gap-6 border-t border-zinc-200/80 pt-8 dark:border-zinc-700/80 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                    Response
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    ~24h on weekdays
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                    Time zone
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    IST (Chennai)
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
                    Connect
                  </p>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-1 inline-flex text-sm font-semibold text-brand underline-offset-4 transition hover:underline"
                  >
                    LinkedIn profile
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
