import { Reveal } from '../common/Reveal.jsx';
import { PremiumCard } from '../common/PremiumCard.jsx';
import { PROFILE } from '../../data/profile.js';

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-[#f7f5f2] py-20 dark:bg-zinc-950/50 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
            About
          </h2>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Building products end-to-end
          </p>
        </Reveal>

        <Reveal className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {PROFILE.about.split('\n\n').map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </Reveal>

        <Reveal className="mt-10 max-w-md">
          <PremiumCard variant="frost" className="inline-flex w-full flex-wrap items-baseline gap-3 px-8 py-6 sm:px-10 sm:py-8">
            <span className="font-display text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {PROFILE.yearsExperience}+
            </span>
            <span className="text-base font-medium leading-snug text-zinc-600 dark:text-zinc-400">
              years shipping production software
            </span>
          </PremiumCard>
        </Reveal>
      </div>
    </section>
  );
}
