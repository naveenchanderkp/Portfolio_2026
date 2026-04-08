import { motion } from 'framer-motion';
import { PROFILE } from '../../data/profile.js';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-zinc-100 dark:border-zinc-800">
      {/* Light blue hero panel (reference right column) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[min(52%,720px)] bg-brand-soft/90 dark:bg-brand/10 lg:block"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[min(52%,720px)] bg-gradient-to-l from-transparent via-brand-soft/40 to-white dark:via-brand/5 dark:to-zinc-950 lg:block"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="order-2 max-w-xl lg:order-1"
          >
            <motion.p
              variants={item}
              className="text-base font-medium text-zinc-600 dark:text-zinc-400"
            >
              Hello Mate 👋
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-4 font-display text-[2rem] font-bold leading-[1.15] tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl xl:text-[3.25rem]"
            >
              I&apos;m {PROFILE.name} a{' '}
              <span className="text-brand">{PROFILE.role}</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 max-w-lg text-base leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-lg"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-float transition hover:bg-brand-hover"
              >
                Book a Call
                <span aria-hidden>→</span>
              </motion.a>
              <motion.a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeDownloadFilename}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900 shadow-sm transition hover:border-zinc-300 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white dark:hover:border-zinc-500"
              >
                <DownloadIcon className="h-4 w-4" aria-hidden />
                Download CV
              </motion.a>
            </motion.div>

            <motion.p variants={item} className="mt-8 text-sm text-zinc-500 dark:text-zinc-500">
              <span className="font-medium text-zinc-400 dark:text-zinc-500">{PROFILE.location}</span>
              {' · '}
              <a
                className="font-medium text-brand hover:underline"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn
              </a>
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <div className="relative w-full max-w-[420px]">
              <FloatBadge className="-left-1 top-4 sm:-left-4 sm:top-8" delay={0}>
                <ReactIcon className="h-7 w-7 text-[#61DAFB]" />
              </FloatBadge>
              <FloatBadge wide className="-right-1 top-20 sm:right-0 sm:top-24" delay={0.5}>
                <span className="font-display text-sm font-bold text-[#3178C6]">TS</span>
              </FloatBadge>
              <FloatBadge wide className="bottom-28 -left-2 sm:bottom-32 sm:-left-4" delay={1}>
                <span className="font-display text-xs font-bold text-[#539E43]">Node</span>
              </FloatBadge>
              <FloatBadge className="-right-2 bottom-12 sm:right-2 sm:bottom-16" delay={1.5}>
                <span className="text-lg font-bold text-[#F7DF1E]">JS</span>
              </FloatBadge>

              <div
                aria-hidden
                className="absolute -bottom-6 left-1/2 h-48 w-[85%] -translate-x-1/2 rounded-[50%] bg-brand/10 blur-3xl dark:bg-brand/20"
              />
              <img
                src="/profile.png"
                alt={`${PROFILE.name} — professional photo`}
                width={420}
                height={520}
                className="relative mx-auto h-auto w-full max-w-[320px] rounded-3xl object-cover object-top shadow-2xl shadow-zinc-900/10 ring-1 ring-zinc-200/80 dark:shadow-black/30 dark:ring-zinc-700 sm:max-w-[380px]"
                loading="eager"
                decoding="async"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatBadge({ children, className, delay = 0, wide = false }) {
  return (
    <motion.div
      className={`absolute z-10 flex items-center justify-center rounded-xl border border-zinc-100 bg-white shadow-card dark:border-zinc-700 dark:bg-zinc-800 ${
        wide
          ? 'h-12 min-w-[3.25rem] px-2.5 sm:h-14 sm:min-w-[3.5rem]'
          : 'h-[3.25rem] w-[3.25rem] sm:h-14 sm:w-14'
      } ${className}`}
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

function DownloadIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );
}

function ReactIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <g fill="none" stroke="#61DAFB" strokeWidth="1.25">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(120 12 12)" />
      </g>
      <circle cx="12" cy="12" r="1.5" fill="#61DAFB" />
    </svg>
  );
}
