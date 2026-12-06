import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Building2, School } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

interface EducationProps {
  educationList: any[];
}

export const Education: React.FC<EducationProps> = ({ educationList }) => {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 max-w-[1240px] mx-auto border-t border-[var(--color-border)] scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.35 }}
        className="max-w-2xl space-y-3 mb-12"
      >
        <p className="font-tech text-xs font-medium uppercase tracking-widest text-[var(--color-accent)]">
          Academics // Timeline
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--color-text)]">
          Education &amp; Coursework
        </h2>
      </motion.div>

      <div className="space-y-6">
        {educationList && educationList.length > 0 ? (
          educationList.map((edu, idx) => {
            const hasArmiet = edu.institution?.toUpperCase().includes('ARMIET');
            const collegeName = hasArmiet
              ? edu.institution
              : 'ARMIET (Alamuri Ratnamala Institute of Engineering and Technology)';
            const universityName = edu.university || 'University of Mumbai';

            return (
              <motion.div
                key={edu.id || idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <SpotlightCard className="rounded-[var(--radius-lg)] p-6 sm:p-9 space-y-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="px-2.5 py-0.5 rounded-md font-tech bg-[var(--color-accent-subtle)] text-[var(--color-accent)] font-medium">
                          {(edu.academicStatus || 'Undergraduate').replace(/fourth\s*year/gi, 'Undergraduate').trim()}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-tech bg-[var(--color-surface-muted)] text-[var(--color-text-muted)]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{edu.startYear || 2023} — {edu.endYear || 2027}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-tech bg-[var(--color-surface-muted)] text-[var(--color-text-muted)]">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>Mumbai, Maharashtra</span>
                        </span>
                      </div>

                      <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-text)] pt-1">
                        {edu.degree || 'B.E. Computer Engineering'}
                      </h3>
                      <p className="font-tech text-xs sm:text-sm text-[var(--color-text-muted)]">
                        Department of {edu.fieldOfStudy || 'Computer Engineering'}
                      </p>
                    </div>

                    <div className="w-11 h-11 rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] hidden md:flex items-center justify-center text-[var(--color-accent)] shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="p-4 rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-start gap-3">
                      <School className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                          Engineering College
                        </div>
                        <div className="text-sm font-semibold text-[var(--color-text)] mt-0.5">
                          {collegeName}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-start gap-3">
                      <Building2 className="w-4 h-4 text-[var(--color-accent-secondary)] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                          Affiliated University
                        </div>
                        <div className="text-sm font-semibold text-[var(--color-text)] mt-0.5">
                          {universityName}
                        </div>
                      </div>
                    </div>
                  </div>

                  {edu.description && (
                    <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-[1.65] pt-4 border-t border-[var(--color-border)] max-w-4xl">
                      {edu.description}
                    </p>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })
        ) : (
          <div className="text-center py-12 text-[var(--color-text-muted)] font-tech text-sm">
            Academic records synchronized via database.
          </div>
        )}
      </div>
    </section>
  );
};
