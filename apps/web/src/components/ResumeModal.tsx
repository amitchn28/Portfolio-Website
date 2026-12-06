import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, CheckCircle2 } from 'lucide-react';
import { portfolioApi } from '../services/api';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeUrl?: string;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, resumeUrl }) => {
  useEffect(() => {
    if (!isOpen) return;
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

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-xl bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-6 sm:p-8 shadow-2xl z-10 space-y-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[var(--color-border)]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-[var(--color-accent-subtle)] flex items-center justify-center text-[var(--color-accent)]">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 id="resume-modal-title" className="font-heading text-base font-bold text-[var(--color-text)]">
                  Curriculum Vitae
                </h3>
                <p className="font-tech text-xs text-[var(--color-text-muted)]">
                  Amit Chauhan &bull; Software Engineer
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume dialog"
              className="w-8 h-8 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] space-y-3 text-center">
            <h4 className="font-heading text-base font-semibold text-[var(--color-text)]">
              Amit Chauhan — Software Engineer &amp; AI Developer CV
            </h4>
            <p className="text-xs sm:text-sm text-[var(--color-text-muted)] max-w-md mx-auto leading-relaxed">
              Includes academic coursework at University of Mumbai, Hybrid Quantum AI research (QAI-OLI), medical imaging CNN pipelines, and full-stack software systems.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-tech bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-success)]" />
              <span>B.E. Computer Engineering Candidate</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-[var(--radius-sm)] text-xs sm:text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
            >
              Close
            </button>
            <a
              href={resumeUrl || '/Amit_Chauhan_Resume.pdf'}
              download="Amit_Chauhan_Resume.pdf"
              onClick={() => portfolioApi.recordEvent('RESUME_DOWNLOAD', '/resume')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
