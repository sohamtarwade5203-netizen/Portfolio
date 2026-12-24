import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import { SectionShell } from './SectionShell';

export function Skills() {
  return (
    <SectionShell
      id="skills"
      sectionNumber="01"
      label="TECHNICAL ARSENAL"
      heading={
        <>
          The <em className="italic text-[var(--accent)]">tools</em> I build
          <br className="hidden sm:inline" /> with.
        </>
      }
      showAmbientDot={false}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.05, ease: 'easeOut' }}
            className="surface-card group rounded-[18px] p-6"
          >
            <h3 className="font-serif text-xl font-normal tracking-tight text-[var(--accent)]">
              {category.title}
            </h3>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="badge-pill rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-primary)]/90"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
