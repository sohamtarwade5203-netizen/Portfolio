import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { profile } from '../data/profile';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-12">
      <div className="mx-auto flex max-w-[1450px] flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div>
          <p className="font-serif text-xl font-medium text-[var(--text-primary)]">
            {profile.firstName}{' '}
            <span className="text-[var(--accent)]">{profile.lastName}</span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Software Engineer | Full-Stack Developer
          </p>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            © 2026 {profile.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>

          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
