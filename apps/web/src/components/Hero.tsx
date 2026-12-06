import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Mail, Github, Linkedin, MapPin } from 'lucide-react';
import { getAssetUrl } from '../utils/assetUrl';

interface HeroProps {
  profileData?: any;
  onOpenResume?: () => void;
  socialsList?: any[];
}

export const Hero: React.FC<HeroProps> = ({ profileData, onOpenResume, socialsList }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const rawAvatar = profileData?.avatarUrl;
  const avatarUrl = getAssetUrl(rawAvatar) || '/avatar.webp';
  const name = profileData?.name || 'Amit Chauhan';
  const headline = profileData?.headline || 'Software Engineer & AI Developer';
  const location = profileData?.location || 'Mumbai, India';

  const statusText = (profileData?.currentStatus || 'Computer Engineering • Software Development')
    .replace(/\s*[•\-–—/|]?\s*fourth\s*year/gi, '')
    .trim() || 'CS Student • Software Development';

  const linkedinUrl =
    socialsList?.find((s) => s.platform?.toLowerCase() === 'linkedin')?.url ||
    'https://www.linkedin.com/in/amit-chauhan-613833329';
  const githubUrl =
    socialsList?.find((s) => s.platform?.toLowerCase() === 'github')?.url ||
    'https://github.com/amitchn28';

  const availabilityLabel =
    profileData?.availability === 'AVAILABLE_INTERNSHIPS'
      ? 'Available for internships'
      : profileData?.availability === 'BUSY_RESEARCH'
      ? 'Focused on research'
      : 'Open to opportunities';

  return (
    <section
      id="home"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8 lg:px-12 max-w-[1240px] mx-auto scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Eyebrow Label */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" aria-hidden="true" />
            <span className="font-tech uppercase tracking-wider font-medium text-[11px] sm:text-xs">
              {statusText}
            </span>
          </div>

          {/* Primary Display Title */}
          <div className="space-y-3">
            <h1 className="font-heading text-[42px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.05] text-[var(--color-text)]">
              {name}
            </h1>
            <p className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.01em] text-[var(--color-accent)]">
              {headline}
            </p>
          </div>

          {/* Concise Value Statement */}
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-xl leading-[1.65]">
            Building intelligent systems, scalable full-stack web applications, and applied hybrid AI research with clarity and engineering precision.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group px-5 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150" />
            </button>

            <button
              type="button"
              onClick={() => onOpenResume?.()}
              className="px-5 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] text-[var(--color-text)] border border-[var(--color-border)] text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150"
            >
              <FileText className="w-4 h-4 text-[var(--color-text-muted)]" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="px-4 py-2.5 rounded-[var(--radius-sm)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]/60 text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Subtle Metadata & Verified Links */}
          <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-[var(--color-text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{location}</span>
            </span>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-text)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-text)] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-[340px] sm:max-w-[380px] surface-card p-3 rounded-[var(--radius-lg)]">
            <div className="aspect-[4/4.2] w-full rounded-[calc(var(--radius-lg)-8px)] overflow-hidden bg-[var(--color-surface-muted)] border border-[var(--color-border)]">
              <img
                src={avatarUrl}
                alt={`${name} portrait`}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/avatar.webp';
                }}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-3 pb-1 px-1.5 flex items-center justify-between gap-2 text-xs">
              <span className="font-tech text-[var(--color-text-muted)] uppercase tracking-wider text-[11px]">
                {availabilityLabel}
              </span>
              <span className="font-tech text-[var(--color-accent)] font-medium text-[11px]">
                B.E. Computer Eng.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
