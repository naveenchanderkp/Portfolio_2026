import { motion } from 'framer-motion';
import { PROFILE } from '../../data/profile.js';

/**
 * Social proof strip — uses your real employers; replace with client logos if you add assets.
 */
export function Partners() {
  const names = PROFILE.experience.map((e) => e.company);

  return (
    <section className="border-b border-zinc-100 bg-zinc-50/80 py-10 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400"
        >
          Proud to collaborate{' '}
          <span className="text-zinc-900 dark:text-white">with</span>
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {names.map((name) => (
            <span
              key={name}
              className="font-display text-xl font-bold text-zinc-300 transition hover:text-zinc-400 dark:text-zinc-600 dark:hover:text-zinc-500 sm:text-2xl"
              style={{ filter: 'grayscale(1)' }}
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
