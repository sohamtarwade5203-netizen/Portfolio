import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';
import { SectionShell } from './SectionShell';

export function Recognition() {
  return (
    <SectionShell
      id="recognition"
      sectionNumber="06"
      label="RECOGNITION"
      heading={
        <>
          Key <em className="italic text-[var(--accent)]">milestones</em>
          <br className="hidden sm:inline" /> &amp; achievements.
        </>
      }
    >
      <div className="border-t border-[var(--border-subtle)]">
        {achievements.map((item, index) => (
          <motion.div
            key={`${item.year}-${item.title}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.05, ease: 'easeOut' }}
            className="grid grid-cols-1 gap-3 border-b border-[var(--border-subtle)] px-2 py-7 transition-colors duration-200 hover:bg-[var(--bg-badge)]/60 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-3"
          >
            {/* Year */}
            <div className="font-mono text-xs text-[var(--text-secondary)] sm:col-span-2">
              {item.year}
            </div>

            {/* Title & Organization */}
            <div className="sm:col-span-7">
              <h3 className="font-serif text-xl font-normal leading-snug text-[var(--text-primary)] sm:text-[1.45rem]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.organization}
              </p>
            </div>

            {/* Category */}
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] sm:col-span-3 sm:text-right sm:text-[11px]">
              {item.category}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
