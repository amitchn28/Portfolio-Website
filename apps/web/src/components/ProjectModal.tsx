import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Layers, Cpu, ShieldAlert } from 'lucide-react';

interface ProjectModalProps {
  project: any | null;
  onClose: () => void;
}

const QAI_ARCHITECTURE_STAGES = [
  {
    step: '01',
    title: 'Pre-Flight Image Quality Gate',
    desc: 'Evaluates Laplacian variance motion blur, illumination variance, specular glare, and color interference before inference. Sub-optimal captures are flagged for recapture.',
  },
  {
    step: '02',
    title: 'Dual Deep Feature Extraction',
    desc: 'ConvNeXt-V2 captures macro-structural lesion context while DenseNet-121 extracts fine cellular morphology and boundary gradients.',
  },
  {
    step: '03',
    title: 'Feature Fusion & 8-D PCA',
    desc: 'Concatenates deep embeddings and applies Principal Component Analysis to project representations into an 8-dimensional quantum latent vector.',
  },
  {
    step: '04',
    title: '8-Qubit Variational Quantum Circuit',
    desc: 'Encodes the 8 latent features using angle embedding followed by parameterized rotation gates and entangling CNOT layers via PennyLane & Qiskit Aer.',
  },
  {
    step: '05',
    title: 'Explainable AI (Grad-CAM)',
    desc: 'Generates gradient-weighted class activation heatmaps highlighting histological tissue regions driving the model prediction.',
  },
  {
    step: '06',
    title: 'Clinical Triage Stratification',
    desc: 'Maps quantum expectation values across four triage classes: OCA (Carcinoma), OPMD (Potentially Malignant), BSore (Benign), and HLT (Healthy).',
  },
];

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  const isQaiOli = project.slug?.includes('quantum') || project.id === 'p1' || project.isFlagship;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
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
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-6 sm:p-8 shadow-2xl z-10 space-y-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--color-border)]">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-tech bg-[var(--color-accent-subtle)] text-[var(--color-accent)] font-medium">
                  {project.category || 'Engineering'}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-tech bg-[var(--color-surface-muted)] text-[var(--color-text-muted)]">
                  {project.status === 'COMPLETED' ? 'Completed' : 'In Progress'}
                </span>
              </div>

              <h3
                id="case-study-title"
                className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-[var(--color-text)] leading-snug"
              >
                {project.title}
              </h3>

              {project.subtitle && (
                <p className="text-sm text-[var(--color-accent)] font-medium">
                  {project.subtitle}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="w-9 h-9 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Links */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Deployment</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)] text-[var(--color-text)] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Repository</span>
                </a>
              )}
            </div>
          )}

          {/* Overview */}
          <div className="space-y-2">
            <h4 className="font-tech text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Overview
            </h4>
            <p className="text-sm sm:text-base text-[var(--color-text)] leading-[1.65]">
              {project.description}
            </p>
          </div>

          {/* QAI-OLI Six-Stage Architecture & Results */}
          {isQaiOli && (
            <div className="space-y-6">
              <div className="p-5 sm:p-6 rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] space-y-4">
                <div className="flex items-center gap-2 font-tech text-xs uppercase tracking-wider text-[var(--color-accent)] font-medium">
                  <Cpu className="w-4 h-4" />
                  <span>Six-Stage Technical Architecture</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {QAI_ARCHITECTURE_STAGES.map((stage) => (
                    <div
                      key={stage.step}
                      className="p-4 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-tech text-[11px] font-semibold px-1.5 py-0.5 rounded bg-[var(--color-accent-subtle)] text-[var(--color-accent)]">
                          {stage.step}
                        </span>
                        <h5 className="font-heading text-xs sm:text-sm font-semibold text-[var(--color-text)]">
                          {stage.title}
                        </h5>
                      </div>
                      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div className="p-5 rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-xs uppercase tracking-wider text-[var(--color-text)] font-medium">
                    Project-Reported Benchmarks
                  </span>
                  <span className="font-tech text-[11px] text-[var(--color-text-muted)]">
                    Test Dataset Evaluation
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {[
                    { value: '98.40%', label: 'Binary Triage' },
                    { value: '83.77%', label: 'Four-Class Accuracy' },
                    { value: '89.40%', label: 'Malignancy F1' },
                    { value: '82.90%', label: 'Macro F1' },
                    { value: '< 2.5s', label: 'Inference Latency' },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="p-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-center"
                    >
                      <div className="font-tech text-lg font-bold text-[var(--color-text)]">{m.value}</div>
                      <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] flex items-start gap-2.5 text-xs text-[var(--color-text-muted)]">
                  <ShieldAlert className="w-4 h-4 text-[var(--color-warning)] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--color-text)]">Research Note:</strong> Project-reported evaluation metrics on test datasets; not a substitute for clinical diagnosis or regulatory approval.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Architecture & Implementation Details for other projects */}
          {!isQaiOli && project.content && (
            <div className="p-5 rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] space-y-3">
              <div className="flex items-center gap-2 font-tech text-xs uppercase tracking-wider text-[var(--color-accent)] font-medium">
                <Cpu className="w-4 h-4" />
                <span>Architecture &amp; Implementation</span>
              </div>
              <div className="whitespace-pre-line text-sm text-[var(--color-text-muted)] leading-[1.65]">
                {project.content}
              </div>
            </div>
          )}

          {/* Stack */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center gap-1.5 font-tech text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              <Layers className="w-3.5 h-3.5" />
              <span>Technologies</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(project.technologies || []).map((t: any, idx: number) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-xs font-tech bg-[var(--color-surface-muted)] text-[var(--color-text)] border border-[var(--color-border)]"
                >
                  {typeof t === 'string' ? t : t.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
