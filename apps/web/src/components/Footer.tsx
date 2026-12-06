import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  profileData?: any;
  socialsList?: any[];
}

export const Footer: React.FC<FooterProps> = ({ profileData, socialsList }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const linkedinUrl =
    socialsList?.find((s) => s.platform?.toLowerCase() === 'linkedin')?.url ||
    'https://www.linkedin.com/in/amit-chauhan-613833329';
  const githubUrl =
    socialsList?.find((s) => s.platform?.toLowerCase() === 'github')?.url ||
    'https://github.com/amitchn28';

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/40">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-10 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-center font-heading text-[11px] font-bold text-[var(--color-text)]">
                AC
              </span>
              <span className="font-heading font-semibold text-sm text-[var(--color-text)]">
                {profileData?.name || 'Amit Chauhan'}
              </span>
            </div>
            <p className="text-xs text-[var(--color-text-muted)] max-w-sm">
              Software Engineer &amp; AI Developer &bull; Computer Engineering
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--color-text-muted)]">
            <a href="#home" className="hover:text-[var(--color-text)] transition-colors">Home</a>
            <a href="#projects" className="hover:text-[var(--color-text)] transition-colors">Projects</a>
            <a href="#about" className="hover:text-[var(--color-text)] transition-colors">About</a>
            <a href="#skills" className="hover:text-[var(--color-text)] transition-colors">Skills</a>
            <a href="#education" className="hover:text-[var(--color-text)] transition-colors">Education</a>
            <a href="#contact" className="hover:text-[var(--color-text)] transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href="#contact"
              aria-label="Contact"
              className="w-8 h-8 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-8 h-8 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors ml-1"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--color-text-muted)] gap-2">
          <span>&copy; {new Date().getFullYear()} {profileData?.name || 'Amit Chauhan'}. All rights reserved.</span>
          <span className="font-tech text-[11px]">Built with React &amp; TypeScript</span>
        </div>
      </div>
    </footer>
  );
};
