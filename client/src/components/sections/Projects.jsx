import { motion } from 'framer-motion';
import { Reveal } from '../common/Reveal.jsx';
import { PROJECTS } from '../../data/projects.js';

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-y border-zinc-200/80 bg-zinc-50 py-20 dark:border-zinc-800/80 dark:bg-zinc-950/50 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Projects
          </h2>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Selected work
          </p>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            Highlights from recent builds — update the list in{' '}
            <code className="rounded bg-zinc-200/80 px-1.5 py-0.5 text-sm dark:bg-zinc-800">
              src/data/projects.js
            </code>
            .
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <motion.article
                whileHover={{ y: -4 }}
                className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(p.techStack || []).map((t) => (
                    <span
                      key={t}
                        className="rounded-md bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand dark:text-brand"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
                  {p.githubLink ? (
                    <a
                      href={p.githubLink}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
                    >
                      GitHub
                    </a>
                  ) : null}
                  {p.liveLink ? (
                    <a
                      href={p.liveLink}
                      target="_blank"
                      rel="noreferrer noopener"
                        className="text-brand underline-offset-4 hover:underline"
                    >
                      Live demo
                    </a>
                  ) : null}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
