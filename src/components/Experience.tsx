import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { type ExperienceEntry, experiences } from '../data/experience';
import { SectionShell } from './SectionShell';

function ExperienceCard({ entry, index }: { entry: ExperienceEntry; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="surface-card rounded-[20px] p-7 sm:p-9"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3 className="font-serif text-2xl font-normal tracking-tight text-[var(--text-primary)] sm:text-[1.85rem]">
            {entry.role}
          </h3>
          <p className="mt-1 text-[15px] font-medium text-[var(--accent)]">
            {entry.company}
          </p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5" />
            {entry.location}
          </p>
        </div>

        <span className="font-mono text-xs text-[var(--text-secondary)]">
          {entry.duration}
        </span>
      </div>

      <ul className="mt-6 space-y-3">
        {entry.responsibilities.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {entry.badges.length > 0 && (
        <div className="mt-7 flex flex-wrap gap-2.5">
          {entry.badges.map((badge) => (
            <span
              key={badge}
              className="badge-pill rounded-full px-4 py-1.5 font-mono text-[11px] text-[var(--text-primary)]/90"
            >
              {badge}
            </span>
          ))}
        </div>
      )}
    </motion.article>
  );
}

export function Experience() {
  return (
    <SectionShell
      id="experience"
      sectionNumber="04"
      label="EXPERIENCE"
      heading={
        <>
          Where I&apos;ve{' '}
          <em className="italic text-[var(--accent)]">worked.</em>
        </>
      }
      showAmbientDot={false}
    >
      {experiences.length > 0 ? (
        <div className="space-y-6">
          {experiences.map((entry, idx) => (
            <ExperienceCard key={entry.id} entry={entry} index={idx} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="surface-card flex min-h-[180px] flex-col justify-center rounded-[20px] p-7 sm:p-9"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
            OPEN TO OPPORTUNITIES
          </p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Actively seeking Software Engineering and Full-Stack Development
            internships where I can contribute to production systems and learn
            from experienced engineering teams.
          </p>
        </motion.div>
      )}
    </SectionShell>
  );
}
