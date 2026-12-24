import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { SectionShell } from './SectionShell';

export function Education() {
  const { education } = profile;

  return (
    <SectionShell
      id="education"
      sectionNumber="03"
      label="ACADEMIC FOUNDATION"
      heading={
        <>
          Where I&apos;m{' '}
          <em className="italic text-[var(--accent)]">learning.</em>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="surface-card rounded-[20px] p-7 sm:p-9"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-serif text-2xl font-normal tracking-tight text-[var(--text-primary)] sm:text-[2rem]">
            {education.degree}
          </h3>
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {education.duration}
          </span>
        </div>

        <p className="mt-1.5 text-[15px] text-[var(--text-secondary)]">
          {education.institution}
        </p>

        {/* Stats */}
        <div className="mt-8 flex flex-wrap gap-x-12 gap-y-5 sm:gap-x-16">
          {education.stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-serif text-4xl font-normal leading-none text-[var(--accent)]">
                {stat.value}
              </div>
              <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Relevant Coursework */}
        <div className="mt-9">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            RELEVANT COURSEWORK
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {education.coursework.map((course) => (
              <span
                key={course}
                className="badge-pill rounded-full px-4 py-1.5 font-mono text-[11px] text-[var(--text-primary)]/90"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </SectionShell>
  );
}
