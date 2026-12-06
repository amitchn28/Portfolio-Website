import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { getAssetUrl } from '../utils/assetUrl';
import { SpotlightCard } from './SpotlightCard';

interface ProfilesProps {
  profileData?: any;
  socialsList?: any[];
}

export const Profiles: React.FC<ProfilesProps> = ({ profileData, socialsList }) => {
  const linkedinUrl =
    socialsList?.find((s) => s.platform?.toLowerCase() === 'linkedin')?.url ||
    'https://www.linkedin.com/in/amit-chauhan-613833329';
  const githubUrl =
    socialsList?.find((s) => s.platform?.toLowerCase() === 'github')?.url ||
    'https://github.com/amitchn28';

  const rawAvatar = profileData?.avatarUrl;
  const avatarUrl = getAssetUrl(rawAvatar) || '/avatar.webp';
  const handle = profileData?.name
    ? profileData.name.replace(/\s+/g, '').toUpperCase()
    : 'AMITCHAUHAN';

  return (
    <section
      id="profiles"
      className="py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-[1240px] mx-auto border-t border-[var(--color-border)] scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35 }}
      >
        <SpotlightCard className="rounded-[var(--radius-lg)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden border border-[var(--color-accent)] bg-[var(--color-surface-muted)] shrink-0">
              <img
                src={avatarUrl}
                alt={profileData?.name || 'Amit Chauhan'}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/avatar.webp';
                }}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-0.5">
              <div className="font-tech text-xs font-medium text-[var(--color-accent)] uppercase tracking-wider">
                @{handle}
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--color-text)]">
                Verified Developer Profiles
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
                Connect on LinkedIn or explore open-source code on GitHub.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] hover:border-[var(--color-accent)] border border-[var(--color-border)] flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 group min-w-[200px]"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="w-4 h-4 text-[var(--color-accent)]" />
                <div>
                  <div className="text-sm font-semibold text-[var(--color-text)]">LinkedIn</div>
                  <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                    Connect
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors" />
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] hover:border-[var(--color-accent-secondary)] border border-[var(--color-border)] flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 group min-w-[200px]"
            >
              <div className="flex items-center gap-3">
                <Github className="w-4 h-4 text-[var(--color-accent-secondary)]" />
                <div>
                  <div className="text-sm font-semibold text-[var(--color-text)]">GitHub</div>
                  <div className="font-tech text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                    Code &amp; Repos
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-secondary)] transition-colors" />
            </a>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
};
