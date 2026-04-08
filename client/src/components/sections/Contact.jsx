import { useState } from 'react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { Reveal } from '../common/Reveal.jsx';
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
      className="scroll-mt-24 border-t border-zinc-200/80 bg-zinc-50 py-20 dark:border-zinc-800/80 dark:bg-zinc-950/50 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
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
          <motion.form
            onSubmit={onSubmit}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8"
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
              className="mt-6 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white shadow-float transition hover:bg-brand-hover"
            >
              Open in email app
            </motion.button>
          </motion.form>
        </Reveal>
      </div>
    </section>
  );
}
