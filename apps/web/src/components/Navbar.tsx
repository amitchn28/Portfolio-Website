import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Sun, Moon, Terminal, Command, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandPalette,
  onOpenTerminal,
}) => {
  const { colorMode, toggleColorMode, siteSettings } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection('contact');
        return;
      }

      const viewportTarget = window.innerHeight * 0.35;
      let best = 'home';
      let minDist = Infinity;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const dist = Math.abs(rect.top - viewportTarget);
          if (rect.top <= viewportTarget + 180 && dist < minDist) {
            minDist = dist;
            best = item.id;
          }
        }
      }
      setActiveSection(best);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const brandName = siteSettings?.siteName || 'Amit Chauhan';
  const isMaintenance = Boolean(siteSettings?.isMaintenance);

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-200 ${
          isMaintenance ? 'top-9' : 'top-0'
        } ${
          isScrolled || mobileMenuOpen
            ? 'bg-[var(--color-nav-bg)] backdrop-blur-lg border-b border-[var(--color-border)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Left Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="inline-flex items-center gap-2.5 text-[var(--color-text)] hover:opacity-85 transition-opacity shrink-0"
          >
            <span className="w-7 h-7 rounded-lg bg-[var(--color-accent-subtle)] border border-[var(--color-border)] flex items-center justify-center font-heading text-xs font-bold text-[var(--color-accent)]">
              AC
            </span>
            <span className="font-heading text-sm sm:text-[15px] font-semibold tracking-tight">
              {brandName}
            </span>
          </a>

          {/* Center Animated Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--color-text)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--color-surface-muted)] border border-[var(--color-border)] -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            {/* Command Palette Shortcut Button */}
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Open Command Palette (Ctrl+K)"
              aria-label="Open Command Palette"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] text-[11px] font-tech text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            {/* Interactive Terminal Button */}
            <button
              type="button"
              onClick={onOpenTerminal}
              title="Launch Interactive Terminal"
              aria-label="Open Interactive Terminal"
              className="w-9 h-9 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] flex items-center justify-center transition-colors"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Light / Dark Toggle */}
            <button
              type="button"
              onClick={toggleColorMode}
              aria-label={colorMode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={colorMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="w-9 h-9 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] flex items-center justify-center transition-colors"
            >
              {colorMode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] text-xs font-semibold transition-colors"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden w-9 h-9 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`fixed inset-x-0 bottom-0 z-40 md:hidden bg-[var(--color-bg)] border-t border-[var(--color-border)] overflow-y-auto ${
            isMaintenance ? 'top-[100px]' : 'top-16'
          }`}
        >
          <div className="px-5 py-6 space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-[var(--radius-sm)] text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="grid grid-cols-2 gap-2 pt-4 mt-4 border-t border-[var(--color-border)]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="py-2.5 px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-text)] flex items-center justify-center gap-1.5"
              >
                <Terminal className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                <span>Terminal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandPalette();
                }}
                className="py-2.5 px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-text)] flex items-center justify-center gap-1.5"
              >
                <Command className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                <span>Search (⌘K)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
