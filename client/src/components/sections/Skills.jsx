import { Reveal } from '../common/Reveal.jsx';
import { PremiumCard, PREMIUM_VARIANTS } from '../common/PremiumCard.jsx';
import { TechStackPill } from '../common/TechStackPill.jsx';
import { PROFILE } from '../../data/profile.js';

function SkillGroup({ title, items, delay, variant }) {
  const isOcean = variant === 'ocean';
  return (
    <Reveal delay={delay}>
      <PremiumCard variant={variant}>
        <h3
          className={`text-sm font-semibold uppercase tracking-wide ${isOcean ? 'text-white/80' : 'text-zinc-500 dark:text-zinc-400'}`}
        >
          {title}
        </h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {items.map((skill) => (
            <li key={skill}>
              <TechStackPill name={skill} surface={isOcean ? 'onDark' : 'default'} />
            </li>
          ))}
        </ul>
      </PremiumCard>
    </Reveal>
  );
}

export function Skills() {
  const { frontend, backend, database } = PROFILE.skills;
  const v = PREMIUM_VARIANTS;
  return (
    <section id="skills" className="scroll-mt-24 bg-[#f7f5f2] py-20 dark:bg-zinc-950 sm:py-28">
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

        <div className="mt-14 grid min-h-[200px] gap-6 md:grid-cols-3 md:gap-7">
          <SkillGroup title="Frontend" items={frontend} delay={0} variant={v[0]} />
          <SkillGroup title="Backend" items={backend} delay={0.06} variant={v[1]} />
          <SkillGroup title="Database" items={database} delay={0.12} variant={v[2]} />
        </div>
      </div>
    </section>
  );
}
