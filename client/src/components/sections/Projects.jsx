import { Reveal } from '../common/Reveal.jsx';
import { ProjectCard } from '../projects/ProjectCard.jsx';
import { PROJECTS } from '../../data/projects.js';

/** Bento spans: row1 featured + medium, row2 three tiles (12-col grid) */
function bentoClass(index) {
  const base = 'col-span-12';
  const lg = [
    'lg:col-span-7', // 0 — hero width
    'lg:col-span-5',
    'lg:col-span-4',
    'lg:col-span-4',
    'lg:col-span-4',
  ];
  return `${base} ${lg[index] ?? 'lg:col-span-4'}`;
}

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-y border-stone-200/60 bg-[#f7f5f2] py-20 dark:border-zinc-800/80 dark:bg-zinc-950 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Projects
          </h2>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Selected work
          </p>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            Highlights from recent builds — production apps, internal tools, and products I&apos;ve contributed to
            with React, Redux, and full-stack delivery.
          </p>
        </Reveal>

        <ul className="mt-14 grid grid-cols-12 gap-5 lg:gap-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} as="li" delay={i * 0.06} className={bentoClass(i)}>
              <ProjectCard project={p} index={i} featured={i === 0} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
