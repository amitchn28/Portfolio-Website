import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, MapPin } from 'lucide-react';
import { portfolioApi } from '../services/api';
import { useTheme } from '../context/ThemeContext';
import { SpotlightCard } from './SpotlightCard';

export const Contact: React.FC = () => {
  const { siteSettings } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const allowMessages = siteSettings?.allowMessages !== false;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setErrorMsg('Please enter a message of at least 10 characters.');
      return;
    }

    setLoading(true);
    try {
      await portfolioApi.submitContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });

      portfolioApi.recordEvent('CONTACT_SUBMISSION', 'portfolio_form');
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 max-w-[1240px] mx-auto border-t border-[var(--color-border)] scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5 space-y-5"
        >
          <p className="font-tech text-xs font-medium uppercase tracking-widest text-[var(--color-accent)]">
            Contact // Inbox
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--color-text)]">
            Let&apos;s work together
          </h2>
          <p className="text-base text-[var(--color-text-muted)] leading-[1.65]">
            Open to software engineering roles, full-stack systems, and applied AI research collaborations.
          </p>

          <div className="pt-4 space-y-3 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[var(--color-accent)]" />
              <span>{siteSettings?.contactEmail || 'amitchn28@gmail.com'}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[var(--color-accent-secondary)]" />
              <span>Mumbai, Maharashtra, India</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7"
        >
          <SpotlightCard className="rounded-[var(--radius-lg)] p-6 sm:p-8">
            {!allowMessages ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-base font-semibold text-[var(--color-text)]">
                  Contact form is currently paused
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Please reach out via LinkedIn or email above.
                </p>
              </div>
            ) : success ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-accent-subtle)] text-[var(--color-success)] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[var(--color-text)]">
                  Message transmitted
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] max-w-sm mx-auto">
                  Thank you for reaching out. Your inquiry has been received and Amit will respond directly.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="px-4 py-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)] text-xs font-medium text-[var(--color-text)] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-[var(--radius-sm)] bg-rose-500/10 border border-rose-500/30 flex items-center gap-2.5 text-xs sm:text-sm text-rose-400"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--color-text)]">
                      Name <span className="text-[var(--color-accent)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-bg)] border border-[var(--color-border)] focus:border-[var(--color-accent)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--color-text)]">
                      Email <span className="text-[var(--color-accent)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-bg)] border border-[var(--color-border)] focus:border-[var(--color-accent)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--color-text)]">
                    Message <span className="text-[var(--color-accent)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell me about your project, role, or research idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-bg)] border border-[var(--color-border)] focus:border-[var(--color-accent)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/60 focus:outline-none resize-y transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-[var(--radius-sm)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-150 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};
