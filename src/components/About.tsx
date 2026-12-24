import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { SectionShell } from './SectionShell';

export function About() {
  return (
    <SectionShell
      id="about"
      sectionNumber="02"
      label="ABOUT"
      heading={
        <>
          Building{' '}
          <em className="italic text-[var(--accent)]">production-grade</em>{' '}
          software applications end-to-end.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {profile.about.map((card, index) => (
          <motion.article
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
            className="surface-card rounded-[20px] p-7 sm:p-9"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
              {card.label}
            </p>
            <p className="mt-5 text-[15px] leading-[1.78] text-[var(--text-secondary)] sm:text-[15.5px]">
              {card.body}
            </p>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}
