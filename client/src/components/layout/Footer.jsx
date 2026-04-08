import { PROFILE } from '../../data/profile.js';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-12 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left sm:px-6 lg:px-8">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          © {year} {PROFILE.name}. Built with React & Tailwind CSS.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <a href={`mailto:${PROFILE.email}`} className="hover:text-brand">
            Email
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-brand"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeDownloadFilename}
            className="hover:text-brand"
          >
            Resume
          </a>
          <a href="#top" className="hover:text-brand">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
