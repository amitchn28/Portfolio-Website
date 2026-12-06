import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Code2, Cpu, Building } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

interface AboutProps {
  profileData?: any;
}

const DEFAULT_ROLES = ['DEVELOPER', 'PROGRAMMER', 'GAMER', 'CODER'];

interface AboutHighlights {
  degree: string;
  college: string;
  majorDomain: string;
  specialization: string;
}

const DEFAULT_HIGHLIGHTS: AboutHighlights = {
  degree: 'B.E. Computer Eng.',
  college: 'ARMIET, Mumbai Univ.',
  majorDomain: 'Full-Stack Development',
  specialization: 'AI • Deep Learning',
};

export const About: React.FC<AboutProps> = ({ profileData }) => {
  const bio = profileData?.fullBio;
  const rawRoles = profileData?.shortBio;
  const rawTagline = profileData?.tagline;

  const highlights = React.useMemo(() => {
    if (profileData?.bannerUrl) {
      try {
        const raw = profileData.bannerUrl;
        if (typeof raw === 'string' && raw.trim().startsWith('{')) {
          const parsed = JSON.parse(raw);
          return {
            degree: parsed.degree || DEFAULT_HIGHLIGHTS.degree,
            college: parsed.college || DEFAULT_HIGHLIGHTS.college,
            majorDomain: parsed.majorDomain || DEFAULT_HIGHLIGHTS.majorDomain,
            specialization: parsed.specialization || DEFAULT_HIGHLIGHTS.specialization,
          };
        }
      } catch {}
    }
    return DEFAULT_HIGHLIGHTS;
  }, [profileData?.bannerUrl]);

  const disciplineText = React.useMemo(() => {
    if (
      typeof rawTagline === 'string' &&
      rawTagline.trim().length > 0 &&
      rawTagline.length <= 45 &&
      !rawTagline.toLowerCase().includes('building intelligent')
    ) {
      return rawTagline.trim();
    }
    return 'Computer Science';
  }, [rawTagline]);

  const rolesList: string[] = React.useMemo(() => {
    if (typeof rawRoles === 'string' && rawRoles.trim().length > 0) {
      const items = rawRoles.split(/[,•|/]/).map((r) => r.trim()).filter(Boolean);
      if (items.length > 0 && !(items.length === 1 && items[0].length > 40)) {
        return items.map((item) => item.toUpperCase());
      }
    }
    return DEFAULT_ROLES;
  }, [rawRoles]);

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (rolesList.length <= 1) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rolesList.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [rolesList.length]);

  const safeIndex = roleIndex % Math.max(rolesList.length, 1);

  const highlightItems = [
    { label: 'Degree', value: highlights.degree, icon: GraduationCap },
    { label: 'College', value: highlights.college, icon: Building },
    { label: 'Major Domain', value: highlights.majorDomain, icon: Code2 },
    { label: 'Specialization', value: highlights.specialization, icon: Cpu },
  ];

  return (
    <section
      id="about"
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
          About // Profile
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--color-text)]">
          Behind the Engineering
        </h2>
      </motion.div>

      <SpotlightCard className="rounded-[var(--radius-lg)] p-6 sm:p-10">
        <div className="space-y-10">
          {/* Top Narrative & Highlight Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[var(--color-text-muted)] leading-[1.7] max-w-prose">
              <p className="text-[var(--color-text)]">
                {bio ||
                  `I am someone who thrives on learning, problem-solving, and continuous growth. My personality blends curiosity, adaptability, and persistence, which helps me approach challenges with optimism and clarity. I value collaboration and clear communication, and I am equally comfortable taking initiative and working independently.`}
              </p>

              <p>
                Currently pursuing my{' '}
                <strong className="font-semibold text-[var(--color-text)]">
                  {highlights.degree} at {highlights.college}
                </strong>
                , my core engineering focus spans{' '}
                <strong className="font-semibold text-[var(--color-accent)]">
                  {highlights.majorDomain}
                </strong>
                , backend microservices, distributed web systems, and applied machine learning research in{' '}
                <strong className="font-semibold text-[var(--color-text)]">
                  {highlights.specialization}
                </strong>
                .
              </p>

              <blockquote className="text-xs sm:text-sm italic border-l-2 border-[var(--color-accent)] pl-4 py-1 text-[var(--color-text-muted)]">
                &ldquo;At my core, I am driven by a desire to make an impact, stay open to new perspectives, and keep evolving both personally and professionally.&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {highlightItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="p-4 rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center gap-3.5 hover:border-[var(--color-accent)] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                        {item.label}
                      </div>
                      <div className="text-sm font-semibold text-[var(--color-text)] truncate">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Signature Rotating Showcase (Admin-Controlled Only — Clean Non-Text Progress Dots) */}
          <div className="pt-10 border-t border-[var(--color-border)] text-center space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="font-tech text-xs text-[var(--color-accent)]" aria-hidden="true">✦</span>
              <span className="font-tech text-xs sm:text-sm uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                The Portfolio Website of The
              </span>
              <span className="font-tech text-xs text-[var(--color-accent)]" aria-hidden="true">✦</span>
            </div>

            <div className="h-20 sm:h-24 md:h-28 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={safeIndex}
                  initial={{ y: 18, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -18, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="font-showcase text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[var(--color-accent)] select-none">
                    {rolesList[safeIndex]}
                  </h3>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-2.5 text-sm sm:text-base">
              <span className="font-heading font-bold text-[var(--color-text)]">
                {profileData?.name || 'Amit Chauhan'}
              </span>
              <span className="text-[var(--color-border)]">|</span>
              <span className="font-tech text-xs sm:text-sm uppercase tracking-wider text-[var(--color-accent-secondary)] font-semibold">
                {disciplineText}
              </span>
            </div>

            {/* Subtle Progress Dots Only (Not clickable role pills) */}
            {rolesList.length > 1 && (
              <div className="flex items-center justify-center gap-2 pt-3" aria-hidden="true">
                {rolesList.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === safeIndex
                        ? 'w-7 bg-[var(--color-accent)]'
                        : 'w-2 bg-[var(--color-border)]'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
};
