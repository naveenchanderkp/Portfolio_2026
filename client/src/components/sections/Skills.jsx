import { motion } from 'framer-motion';
import { Reveal } from '../common/Reveal.jsx';
import { PROFILE } from '../../data/profile.js';

function SkillGroup({ title, items, delay }) {
  return (
    <Reveal
      delay={delay}
      className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {title}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((skill) => (
          <motion.li
            key={skill}
            whileHover={{ y: -2 }}
            className="rounded-lg border border-zinc-200 bg-brand-soft/50 px-3 py-1.5 text-sm font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-100"
          >
            {skill}
          </motion.li>
        ))}
      </ul>
    </Reveal>
  );
}

export function Skills() {
  const { frontend, backend, database } = PROFILE.skills;
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Services
          </h2>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Tools I use every day
          </p>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            Focused stacks for modern full stack delivery — from UI state to persistence.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <SkillGroup title="Frontend" items={frontend} delay={0} />
          <SkillGroup title="Backend" items={backend} delay={0.06} />
          <SkillGroup title="Database" items={database} delay={0.12} />
        </div>
      </div>
    </section>
  );
}
