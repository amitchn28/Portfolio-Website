import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Terminal, Github, Linkedin, MapPin, Clock, Cpu, Layers } from 'lucide-react';
import { getAssetUrl } from '../utils/assetUrl';

interface HeroProps {
  profileData?: any;
  onOpenResume?: () => void;
  onOpenTerminal?: () => void;
  socialsList?: any[];
}

export const Hero: React.FC<HeroProps> = ({
  profileData,
  onOpenResume,
  onOpenTerminal,
  socialsList,
}) => {
  const [mumbaiTime, setMumbaiTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setMumbaiTime(`${now} IST`);
      } catch {
        setMumbaiTime('IST UTC+5:30');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const rawAvatar = profileData?.avatarUrl;
  const avatarUrl = getAssetUrl(rawAvatar) || '/avatar.webp';
  const name = profileData?.name || 'Amit Chauhan';
  const headline = profileData?.headline || 'Software Engineer & AI Developer';
  const location = profileData?.location || 'Mumbai, India';

  const statusText =
    (profileData?.currentStatus || 'CS STUDENT')
      .replace(/\s*[•\-–—/|]?\s*fourth\s*year/gi, '')
      .trim() || 'CS STUDENT';

  const linkedinUrl =
    socialsList?.find((s) => s.platform?.toLowerCase() === 'linkedin')?.url ||
    'https://www.linkedin.com/in/amit-chauhan-613833329';
  const githubUrl =
    socialsList?.find((s) => s.platform?.toLowerCase() === 'github')?.url ||
    'https://github.com/amitchn28';

  const availabilityLabel =
    profileData?.availability === 'AVAILABLE_INTERNSHIPS'
      ? 'Available for Internships'
      : profileData?.availability === 'BUSY_RESEARCH'
      ? 'Focused on Research'
      : 'Open to Opportunities';

  return (
    <section
      id="home"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8 lg:px-12 max-w-[1240px] mx-auto scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Live Status + Mumbai Clock Strip */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-tech uppercase tracking-wider font-medium text-[11px] text-[var(--color-text)]">
                {statusText}
              </span>
            </div>

            {mumbaiTime && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] font-tech text-[11px] text-[var(--color-text-muted)] backdrop-blur-md">
                <Clock className="w-3 h-3 text-[var(--color-accent)]" />
                <span>{mumbaiTime}</span>
              </div>
            )}
          </div>

          {/* Primary Display Title */}
          <div className="space-y-3">
            <p className="font-tech text-xs sm:text-sm text-[var(--color-text-muted)] tracking-wider">
              Hello World, I&apos;m
            </p>
            <h1 className="font-heading text-[42px] sm:text-[58px] lg:text-[70px] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--color-text)]">
              {name.split(' ')[0]}{' '}
              <span className="text-[var(--color-accent)]">
                {name.split(' ').slice(1).join(' ') || ''}
              </span>
            </h1>
            <p className="font-tech text-xs sm:text-sm uppercase tracking-[0.16em] text-[var(--color-accent-secondary)] font-semibold">
              {headline}
            </p>
          </div>

          {/* Concise Value Statement */}
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-xl leading-[1.65]">
            Building intelligent systems, scalable full-stack web applications, and applied hybrid quantum-classical AI solutions.
          </p>

          {/* Interactive CTA Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group px-5 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] text-sm font-semibold inline-flex items-center gap-2 transition-all duration-150 hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onOpenResume?.()}
              className="px-5 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] text-[var(--color-text)] border border-[var(--color-border)] text-sm font-medium inline-flex items-center gap-2 transition-all duration-150 hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4 text-[var(--color-accent)]" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenTerminal?.()}
              className="px-4 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] border border-[var(--color-border)] font-tech text-xs sm:text-sm inline-flex items-center gap-2 transition-all duration-150 hover:-translate-y-0.5"
            >
              <Terminal className="w-4 h-4 text-[var(--color-accent)]" />
              <span>Run Shell</span>
            </button>
          </div>

          {/* Socials & Location */}
          <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-[var(--color-text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" />
              <span>{location}</span>
            </span>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-text)] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[var(--color-accent-secondary)]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-text)] transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-[var(--color-accent)]" />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* Right Portrait Frame + Floating Interactive Parallax Chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[375px]">
            {/* Ambient subtle twilight halo behind portrait matching avatar colors */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[28px] opacity-30 blur-2xl pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-secondary))',
              }}
            />

            {/* Floating Interactive Badge 1 (Top-Left) */}
            <motion.button
              type="button"
              onClick={() => scrollTo('projects')}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -left-8 top-8 z-20 px-3.5 py-2 rounded-xl surface-card shadow-lg items-center gap-2 hover:border-[var(--color-accent)] transition-colors"
            >
              <Cpu className="w-4 h-4 text-[var(--color-accent)]" />
              <div className="text-left">
                <div className="font-tech text-[10px] text-[var(--color-text-muted)] uppercase">Flagship</div>
                <div className="text-xs font-semibold text-[var(--color-text)]">QAI-OLI • 8-Qubit</div>
              </div>
            </motion.button>

            {/* Floating Interactive Badge 2 (Bottom-Right) */}
            <motion.button
              type="button"
              onClick={() => scrollTo('skills')}
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="hidden sm:flex absolute -right-6 bottom-16 z-20 px-3.5 py-2 rounded-xl surface-card shadow-lg items-center gap-2 hover:border-[var(--color-accent-secondary)] transition-colors"
            >
              <Layers className="w-4 h-4 text-[var(--color-accent-secondary)]" />
              <div className="text-left">
                <div className="font-tech text-[10px] text-[var(--color-text-muted)] uppercase">Focus</div>
                <div className="text-xs font-semibold text-[var(--color-text)]">Full-Stack &amp; AI</div>
              </div>
            </motion.button>

            {/* Portrait Card */}
            <div className="relative z-10 surface-card p-3 rounded-[var(--radius-lg)] shadow-2xl">
              <div className="aspect-[4/4.2] w-full rounded-[calc(var(--radius-lg)-8px)] overflow-hidden bg-[var(--color-surface-muted)] border border-[var(--color-border)] group">
                <img
                  src={avatarUrl}
                  alt={`${name} portrait`}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/avatar.webp';
                  }}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <div className="pt-3 pb-1 px-2 flex items-center justify-between gap-2 text-xs">
                <span className="font-tech text-[var(--color-text-muted)] uppercase tracking-wider text-[11px]">
                  {availabilityLabel}
                </span>
                <span className="font-tech text-[var(--color-accent)] font-medium text-[11px]">
                  B.E. Computer Eng.
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
