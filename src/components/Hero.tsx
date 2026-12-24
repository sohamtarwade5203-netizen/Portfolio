import { motion } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { profile } from '../data/profile';

const HERO_STACK = [
  'Java',
  'Python',
  'TypeScript',
  'React.js',
  'Node.js',
  'MongoDB',
  'Gemini AI',
];

export function Hero() {
  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      {/* Subtle ambient background radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-12 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: 'var(--glow-blue)' }}
      />

      {/* Subtle oversized watermark typography */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-2 hidden select-none font-serif text-[8rem] font-normal leading-none tracking-tight text-white/[0.025] lg:block xl:text-[10.5rem]"
      >
        {profile.lastName}
      </span>

      <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Status Metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.16em] sm:text-[11px]">
              <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                </span>
                {profile.availability}
              </span>
              <span className="text-[var(--text-muted)]">•</span>
              <span className="text-[var(--text-secondary)]">
                {profile.location.toUpperCase()}
              </span>
              <span className="text-[var(--text-muted)]">•</span>
              <span className="text-[var(--accent)]">
                {profile.internshipStatus}
              </span>
            </div>

            {/* Monospace Email */}
            <div className="mt-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                {profile.email.toUpperCase()}
              </a>
            </div>

            {/* Main Editorial Heading */}
            <h1 className="mt-6 font-serif text-[2.6rem] font-normal leading-[1.03] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[3.5rem] md:text-[4.2rem] xl:text-[4.75rem]">
              Hi, I&apos;m{' '}
              <span className="text-[var(--accent)]">{profile.fullName}</span>
              <br />
              <span className="text-[var(--accent)]">Software Engineer</span>
              <br />
              <span className="text-[0.74em] text-[var(--text-secondary)]">
                | Full-Stack Developer
              </span>
            </h1>

            {/* Introduction */}
            <p className="mt-7 max-w-[600px] text-[15px] leading-[1.72] text-[var(--text-secondary)] sm:text-base">
              {profile.heroIntro}
            </p>

            {/* Numerical Statistics */}
            <div className="mt-9 flex flex-wrap items-baseline gap-x-8 gap-y-4 sm:gap-x-11">
              {profile.heroStats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2.5">
                  <span className="font-serif text-3xl font-normal tracking-tight text-[var(--accent)] sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] sm:text-[11px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>

              <button
                type="button"
                onClick={scrollToContact}
                style={{ boxShadow: 'var(--btn-primary-shadow)' }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--accent-contrast)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-strong)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5" />
                Hire Me
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>

            {/* Compact Tech Stack Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                STACK:
              </span>
              {HERO_STACK.map((item) => (
                <span
                  key={item}
                  className="badge-pill rounded-md px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Circular Monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
            className="flex items-center justify-center lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex h-[270px] w-[270px] items-center justify-center sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px]"
            >
              {/* Outer electric-blue ambient glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full blur-[56px]"
                style={{ background: 'var(--glow-blue-strong)' }}
              />

              {/* Rotating glowing orbital rings */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-[48%_52%_50%_50%/50%_48%_52%_50%] border border-[var(--accent)]/40 shadow-[0_0_40px_var(--glow-blue)]"
                style={{
                  backgroundColor: 'var(--monogram-ring-bg)',
                }}
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-3 rounded-[52%_48%_51%_49%/48%_52%_49%_51%] border border-[var(--accent)]/30"
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-7 rounded-[49%_51%_47%_53%/52%_48%_51%_49%] border border-[var(--accent)]/25"
              />

              {/* Warm ambient glow near bottom of center circle */}
              <div
                aria-hidden="true"
                className="absolute bottom-8 h-24 w-44 rounded-full blur-2xl"
                style={{ background: 'var(--glow-warm)' }}
              />

              {/* White Circular Center with Black Serif Monogram S */}
              <div
                style={{ boxShadow: 'var(--monogram-center-shadow)' }}
                className="relative flex h-[175px] w-[175px] items-center justify-center rounded-full border border-black/5 bg-white sm:h-[225px] sm:w-[225px] lg:h-[260px] lg:w-[260px]"
              >
                <span className="select-none font-serif text-[5.5rem] font-normal italic leading-none text-[#08090B] sm:text-[7rem] lg:text-[8.25rem]">
                  {profile.monogram}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
