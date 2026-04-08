import { Reveal } from '../common/Reveal.jsx';
import { PremiumCard, premiumTextBody, premiumTextTitle, premiumVariantForIndex } from '../common/PremiumCard.jsx';
import { PROFILE } from '../../data/profile.js';

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-[#fafaf9] py-20 dark:bg-zinc-950 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Experience
          </h2>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Where I&apos;ve contributed
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROFILE.experience.map((job, i) => {
            const variant = premiumVariantForIndex(i);
            const isOcean = variant === 'ocean';
            return (
              <Reveal key={job.company} delay={i * 0.06}>
                <PremiumCard variant={variant} className="flex h-full flex-col">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className={premiumTextTitle(variant)}>{job.company}</h3>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                        isOcean
                          ? 'bg-white/20 text-white ring-1 ring-white/30'
                          : 'bg-brand/12 text-brand ring-1 ring-brand/20 dark:bg-brand/20'
                      }`}
                    >
                      {job.period}
                    </span>
                  </div>
                  <p className={`mt-4 flex-1 ${premiumTextBody(variant)}`}>{job.summary}</p>
                </PremiumCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
