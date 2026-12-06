import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal,
  FileText,
  FolderGit2,
  User,
  Wrench,
  GraduationCap,
  Mail,
  Sun,
  Moon,
  Copy,
  Check,
  X,
  ArrowRight,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  onOpenFlagship?: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenTerminal,
  onOpenResume,
  onOpenFlagship,
}) => {
  const { colorMode, toggleColorMode, siteSettings } = useTheme();
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const jumpTo = (id: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleCopyEmail = async () => {
    const email = siteSettings?.contactEmail || 'amitchn28@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1600);
    } catch {}
  };

  const actions = [
    {
      id: 'terminal',
      label: 'Open Interactive Terminal (amit@portfolio:~$)',
      group: 'Live Tools',
      icon: Terminal,
      shortcut: '>_',
      run: () => {
        onClose();
        onOpenTerminal();
      },
    },
    ...(onOpenFlagship
      ? [
          {
            id: 'flagship',
            label: 'Inspect QAI-OLI Flagship Case Study',
            group: 'Live Tools',
            icon: FolderGit2,
            shortcut: 'QAI',
            run: () => {
              onClose();
              onOpenFlagship();
            },
          },
        ]
      : []),
    {
      id: 'resume',
      label: 'Preview & Download Resume PDF',
      group: 'Live Tools',
      icon: FileText,
      shortcut: 'CV',
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'theme',
      label: `Switch to ${colorMode === 'dark' ? 'Light' : 'Dark'} Appearance`,
      group: 'Preferences',
      icon: colorMode === 'dark' ? Sun : Moon,
      shortcut: colorMode === 'dark' ? 'LIGHT' : 'DARK',
      run: () => {
        toggleColorMode();
      },
    },
    {
      id: 'copy-email',
      label: copiedEmail ? 'Email copied to clipboard!' : 'Copy Contact Email Address',
      group: 'Quick Actions',
      icon: copiedEmail ? Check : Copy,
      shortcut: 'COPY',
      run: handleCopyEmail,
    },
    { id: 'nav-home', label: 'Go to Hero / Overview', group: 'Sections', icon: User, shortcut: '#home', run: () => jumpTo('home') },
    { id: 'nav-projects', label: 'Go to Selected Projects', group: 'Sections', icon: FolderGit2, shortcut: '#projects', run: () => jumpTo('projects') },
    { id: 'nav-about', label: 'Go to About & Showcase', group: 'Sections', icon: User, shortcut: '#about', run: () => jumpTo('about') },
    { id: 'nav-skills', label: 'Go to Technical Skills', group: 'Sections', icon: Wrench, shortcut: '#skills', run: () => jumpTo('skills') },
    { id: 'nav-edu', label: 'Go to Education Timeline', group: 'Sections', icon: GraduationCap, shortcut: '#education', run: () => jumpTo('education') },
    { id: 'nav-contact', label: 'Go to Contact Form', group: 'Sections', icon: Mail, shortcut: '#contact', run: () => jumpTo('contact') },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.16 }}
          className="relative w-full max-w-xl bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-md)] shadow-2xl overflow-hidden z-10"
        >
          {/* Search Input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--color-border)]">
            <Search className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sections, run terminal, switch theme..."
              className="w-full bg-transparent text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close command palette"
              className="p-1 rounded text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="py-10 text-center text-xs font-tech text-[var(--color-text-muted)]">
                No matching command found.
              </div>
            ) : (
              filtered.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    type="button"
                    onClick={action.run}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[var(--radius-sm)] text-left hover:bg-[var(--color-surface-muted)] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-7 h-7 rounded-md bg-[var(--color-accent-subtle)] text-[var(--color-accent)] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-medium text-[var(--color-text)] truncate">
                          {action.label}
                        </div>
                        <div className="font-tech text-[10px] text-[var(--color-text-muted)] uppercase">
                          {action.group}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
                        {action.shortcut}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Hint */}
          <div className="px-4 py-2.5 border-t border-[var(--color-border)] bg-[var(--color-surface-muted)] flex items-center justify-between text-[11px] font-tech text-[var(--color-text-muted)]">
            <span>Tip: Press Ctrl+K / Cmd+K anytime</span>
            <span>ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
