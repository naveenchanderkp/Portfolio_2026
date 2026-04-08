/**
 * Brand-tinted Tailwind classes per technology (~official colors).
 * Use surface: 'onDark' on teal/green (ocean) cards so pills stay readable.
 */
const STYLES = {
  react:
    'bg-[#61DAFB]/50 text-[#003d4d] ring-1 ring-[#087EA4]/45 shadow-sm [text-shadow:none] dark:bg-[#61DAFB]/22 dark:text-[#7ae8ff] dark:ring-[#61DAFB]/45',
  redux:
    'bg-[#764ABC]/22 text-[#4c2889] ring-1 ring-[#764ABC]/40 dark:bg-[#764ABC]/20 dark:text-[#d6bcfa] dark:ring-[#764ABC]/35',
  javascript:
    'bg-[#F7DF1E]/50 text-[#1a1a1a] ring-1 ring-[#F0DB4F]/70 dark:bg-[#F7DF1E]/25 dark:text-[#F7DF1E] dark:ring-[#F7DF1E]/40',
  typescript:
    'bg-[#3178C6]/20 text-[#235a97] ring-1 ring-[#3178C6]/40 dark:bg-[#3178C6]/25 dark:text-[#79b8ff] dark:ring-[#3178C6]/35',
  css: 'bg-[#264DE4]/18 text-[#1e4ed8] ring-1 ring-[#264DE4]/35 dark:bg-[#264DE4]/20 dark:text-[#93c5fd] dark:ring-[#264DE4]/30',
  html: 'bg-[#E34F26]/18 text-[#b91c1c] ring-1 ring-[#E34F26]/35 dark:bg-[#E34F26]/15 dark:text-[#fca5a5]',
  tailwind:
    'bg-[#06B6D4]/18 text-[#0e7490] ring-1 ring-[#06B6D4]/40 dark:bg-[#06B6D4]/15 dark:text-[#67e8f9]',
  vite: 'bg-[#646CFF]/20 text-[#4349c2] ring-1 ring-[#646CFF]/40 dark:text-[#a5b4fc]',
  nodejs:
    'bg-[#339933]/22 text-[#1e5f1e] ring-1 ring-[#339933]/45 dark:bg-[#339933]/18 dark:text-[#86efac] dark:ring-[#339933]/35',
  express:
    'bg-zinc-300/90 text-zinc-900 ring-1 ring-zinc-400/80 dark:bg-zinc-600 dark:text-zinc-100 dark:ring-zinc-500',
  mongodb:
    'bg-[#47A248]/20 text-[#0f5d1e] ring-1 ring-[#47A248]/45 dark:bg-[#47A248]/15 dark:text-[#86efac] dark:ring-[#47A248]/35',
  jwt: 'bg-[#fb0150]/12 text-[#be123c] ring-1 ring-[#fb0150]/25 dark:text-[#fda4af]',
  multer: 'bg-amber-100 text-amber-950 ring-1 ring-amber-300/80 dark:bg-amber-900/40 dark:text-amber-100',
  docker:
    'bg-[#2496ED]/18 text-[#0c4a6e] ring-1 ring-[#2496ED]/40 dark:bg-[#2496ED]/15 dark:text-[#7dd3fc]',
  cicd:
    'bg-slate-200/90 text-slate-900 ring-1 ring-slate-300 dark:bg-slate-700 dark:text-slate-100',
  chartjs: 'bg-[#FF6384]/15 text-[#be185d] ring-1 ring-[#FF6384]/30 dark:text-[#fda4af]',
};

/** Light “chip” on dark teal/green cards — opaque bg + dark label for contrast */
const STYLES_ON_DARK = {
  react:
    'bg-white/95 text-[#087EA4] ring-1 ring-cyan-200/90 shadow-md [text-shadow:none] dark:bg-white/95 dark:text-[#087EA4]',
  redux: 'bg-white/95 text-[#593d88] ring-1 ring-violet-200/90 shadow-md',
  javascript: 'bg-[#FFFBEB] text-[#854d0e] ring-1 ring-amber-200/90 shadow-md',
  typescript: 'bg-white/95 text-[#235a97] ring-1 ring-blue-200/90 shadow-md',
  css: 'bg-white/95 text-[#1e4ed8] ring-1 ring-blue-200/90 shadow-md',
  html: 'bg-white/95 text-[#c2410c] ring-1 ring-orange-200/90 shadow-md',
  tailwind: 'bg-cyan-50/95 text-[#0e7490] ring-1 ring-cyan-200/90 shadow-md',
  vite: 'bg-violet-50/95 text-[#4349c2] ring-1 ring-violet-200/90 shadow-md',
  nodejs: 'bg-emerald-50/95 text-[#14532d] ring-1 ring-emerald-200/90 shadow-md',
  express: 'bg-zinc-100/95 text-zinc-900 ring-1 ring-zinc-300/90 shadow-md',
  mongodb: 'bg-white/95 text-[#0f5d1e] ring-1 ring-[#47A248]/50 shadow-md',
  jwt: 'bg-rose-50/95 text-[#9f1239] ring-1 ring-rose-200/90 shadow-md',
  multer: 'bg-amber-50/95 text-amber-950 ring-1 ring-amber-200/90 shadow-md',
  docker: 'bg-sky-50/95 text-[#0c4a6e] ring-1 ring-sky-200/90 shadow-md',
  cicd: 'bg-slate-100/95 text-slate-900 ring-1 ring-slate-300/90 shadow-md',
  chartjs: 'bg-rose-50/95 text-[#9d174d] ring-1 ring-rose-200/90 shadow-md',
};

const DEFAULT_BADGE =
  'bg-white/75 text-zinc-800 ring-1 ring-zinc-200/90 shadow-sm backdrop-blur-sm dark:bg-white/10 dark:text-zinc-100 dark:ring-white/15';

const DEFAULT_ON_DARK =
  'bg-white/92 text-zinc-900 ring-1 ring-white/70 shadow-md [text-shadow:none]';

/** Map many spellings → canonical STYLES key */
const ALIAS = {
  react: 'react',
  redux: 'redux',
  javascript: 'javascript',
  js: 'javascript',
  typescript: 'typescript',
  ts: 'typescript',
  css: 'css',
  html: 'html',
  tailwind: 'tailwind',
  tailwindcss: 'tailwind',
  vite: 'vite',
  node: 'nodejs',
  nodejs: 'nodejs',
  'node.js': 'nodejs',
  express: 'express',
  expressjs: 'express',
  mongodb: 'mongodb',
  mongo: 'mongodb',
  jwt: 'jwt',
  multer: 'multer',
  docker: 'docker',
  cicd: 'cicd',
  'ci/cd': 'cicd',
  chartjs: 'chartjs',
  'chart.js': 'chartjs',
};

function resolveCanonical(skillName) {
  const raw = String(skillName).toLowerCase().trim();
  const compact = raw.replace(/\s+/g, '');
  return (
    ALIAS[raw] ||
    ALIAS[compact] ||
    (STYLES[raw] ? raw : null) ||
    (STYLES[compact] ? compact : null)
  );
}

/**
 * @param {string} skillName
 * @param {{ surface?: 'default' | 'onDark' }} [options]
 */
export function getTechBadgeClassName(skillName, options = {}) {
  const surface = options.surface ?? 'default';
  const canonical = resolveCanonical(skillName);

  if (surface === 'onDark') {
    if (canonical && STYLES_ON_DARK[canonical]) return STYLES_ON_DARK[canonical];
    return DEFAULT_ON_DARK;
  }

  if (canonical && STYLES[canonical]) return STYLES[canonical];
  return DEFAULT_BADGE;
}
