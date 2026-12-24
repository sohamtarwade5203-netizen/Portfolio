import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionShellProps {
  id: string;
  sectionNumber: string;
  label: string;
  heading: ReactNode;
  children: ReactNode;
  showAmbientDot?: boolean;
}

export function SectionShell({
  id,
  sectionNumber,
  label,
  heading,
  children,
  showAmbientDot = true,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className="relative scroll-mt-20 border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative lg:col-span-4 xl:col-span-3"
          >
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                ({sectionNumber}) {label}
              </p>
              <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[2.75rem]">
                {heading}
              </h2>

              {showAmbientDot && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative mt-16 hidden h-28 w-28 items-center justify-center lg:flex"
                >
                  <div
                    className="absolute inset-0 rounded-full blur-2xl"
                    style={{ background: 'var(--glow-blue-strong)' }}
                  />
                  <div className="relative flex h-6 w-6 items-center justify-center rounded-full border border-[var(--accent)]/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column Content */}
          <div className="lg:col-span-8 xl:col-span-9">{children}</div>
        </div>
      </div>
    </section>
  );
}
