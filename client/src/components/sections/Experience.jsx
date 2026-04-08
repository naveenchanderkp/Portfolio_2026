import { Reveal } from '../common/Reveal.jsx';
import { PROFILE } from '../../data/profile.js';

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Experience
          </h2>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Where I&apos;ve contributed
          </p>
        </Reveal>

        <ul className="relative mt-12 space-y-6 border-l border-zinc-200 pl-8 dark:border-zinc-800">
          {PROFILE.experience.map((job, i) => (
            <Reveal key={job.company} as="li" delay={i * 0.06} className="relative">
              <span className="absolute -left-[21px] top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand dark:border-zinc-950" />
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {job.company}
                  </h3>
                  <span className="text-sm font-medium text-brand">
                    {job.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {job.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
