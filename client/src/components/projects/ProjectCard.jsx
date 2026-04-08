import { motion } from 'framer-motion';
import {
  PremiumCard,
  premiumTextBody,
  premiumTextTitle,
  premiumVariantForIndex,
} from '../common/PremiumCard.jsx';
import { TechStackPill } from '../common/TechStackPill.jsx';

export function ProjectCard({ project, index, featured = false }) {
  const variant = premiumVariantForIndex(index);
  const isOcean = variant === 'ocean';

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      className={`h-full ${featured ? 'lg:min-h-[320px]' : 'min-h-[260px]'}`}
    >
      <PremiumCard
        variant={variant}
        className={`flex h-full flex-col ${featured ? 'justify-center lg:py-10' : ''}`}
      >
        <h3
          className={`${premiumTextTitle(variant)} ${featured ? 'lg:text-2xl' : ''}`}
        >
          {project.title}
        </h3>
        <p className={`mt-4 flex-1 ${premiumTextBody(variant)}`}>{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {(project.techStack || []).map((t) => (
            <TechStackPill key={t} name={t} surface={isOcean ? 'onDark' : 'default'} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.githubLink ? (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer noopener"
              className={
                isOcean
                  ? 'rounded-full bg-white/25 px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,0,0,0.15)] ring-1 ring-white/35 transition hover:bg-white/35'
                  : 'rounded-full border border-zinc-200/90 bg-white/70 px-5 py-2.5 text-sm font-bold text-zinc-800 shadow-md transition hover:bg-white dark:border-zinc-600 dark:bg-zinc-800/90 dark:text-zinc-100'
              }
            >
              GitHub
            </a>
          ) : null}
          {project.liveLink ? (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer noopener"
              className={
                isOcean
                  ? 'rounded-full bg-white px-5 py-2.5 text-sm font-bold text-teal-900 shadow-lg transition hover:bg-white/95'
                  : 'rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-zinc-900/20 transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900'
              }
            >
              Live demo
            </a>
          ) : null}
        </div>
      </PremiumCard>
    </motion.article>
  );
}
