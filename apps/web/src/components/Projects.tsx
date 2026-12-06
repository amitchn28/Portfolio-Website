import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight, Cpu } from 'lucide-react';
import { ProjectModal } from './ProjectModal';
import { SpotlightCard } from './SpotlightCard';
import { portfolioApi } from '../services/api';

interface ProjectsProps {
  projectsList: any[];
}

const QAI_MINI_STAGES = [
  { id: '01', label: 'Quality Gate', detail: 'Detects blur, glare, and illumination variance before inference.' },
  { id: '02', label: 'Dual Backbones', detail: 'ConvNeXt-V2 (macro context) + DenseNet-121 (cellular texture).' },
  { id: '03', label: '8-D PCA Fusion', detail: 'Compresses fused deep features into an 8-dimensional latent vector.' },
  { id: '04', label: '8-Qubit VQC', detail: 'Angle embedding + entangling CNOT gates in PennyLane & Qiskit Aer.' },
  { id: '05', label: 'Grad-CAM XAI', detail: 'Generates visual tissue activation heatmaps for interpretability.' },
  { id: '06', label: 'Clinical Triage', detail: 'Stratifies outputs into OCA, OPMD, BSore, and HLT classes.' },
];

export const Projects: React.FC<ProjectsProps> = ({ projectsList }) => {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [activeStage, setActiveStage] = useState(0);

  const flagshipProject =
    projectsList.find((p) => p.isFlagship || p.slug?.includes('quantum') || p.id === 'p1') ||
    projectsList[0];
  const standardProjects = projectsList.filter((p) => p.id !== flagshipProject?.id);

  const handleOpenProject = (project: any) => {
    portfolioApi.recordEvent('PROJECT_VIEW', project.slug || project.title);
    setSelectedProject(project);
  };

  const handleLinkClick = (project: any) => {
    portfolioApi.recordEvent('PROJECT_VIEW', project.slug || project.title);
  };

  return (
    <section
      id="projects"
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
          Projects // Showcase
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--color-text)]">
          Featured Engineering &amp; Research
        </h2>
        <p className="text-base text-[var(--color-text-muted)] leading-relaxed">
          Hybrid quantum-classical AI pipelines, computer vision diagnostics, and full-stack software systems.
        </p>
      </motion.div>

      {/* 1. Flagship Interactive Case Study Card (QAI-OLI) */}
      {flagshipProject && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <SpotlightCard className="rounded-[var(--radius-lg)] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[var(--color-border)]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-tech font-semibold uppercase tracking-wider bg-[var(--color-accent-subtle)] text-[var(--color-accent)]">
                  Flagship Research
                </span>
                <span className="px-2.5 py-1 rounded-md text-[11px] font-tech bg-[var(--color-surface-muted)] text-[var(--color-text-muted)]">
                  {flagshipProject.category || 'Quantum-Classical AI'}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 font-tech text-xs text-[var(--color-accent-secondary)] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{flagshipProject.status === 'COMPLETED' ? 'Completed' : 'In Progress'}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
              {/* Left Overview + Interactive Pipeline Explorer */}
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-[var(--color-text)]">
                    {flagshipProject.title}
                  </h3>
                  {flagshipProject.subtitle && (
                    <p className="text-sm sm:text-base text-[var(--color-accent)] font-medium">
                      {flagshipProject.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-[1.65]">
                  {flagshipProject.description}
                </p>

                {/* Interactive 6-Stage Pipeline Explorer */}
                <div className="p-4 rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-tech text-[11px] uppercase tracking-wider text-[var(--color-accent)] font-medium">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>Interactive Pipeline Architecture</span>
                    </span>
                    <span className="font-tech text-[10px] text-[var(--color-text-muted)]">
                      Click stage {activeStage + 1}/6
                    </span>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {QAI_MINI_STAGES.map((st, idx) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setActiveStage(idx)}
                        className={`p-2 rounded-lg border text-left transition-all duration-150 ${
                          activeStage === idx
                            ? 'bg-[var(--color-accent-subtle)] border-[var(--color-accent)] text-[var(--color-text)]'
                            : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                        }`}
                      >
                        <div className="font-tech text-[10px] text-[var(--color-accent)]">{st.id}</div>
                        <div className="text-[11px] font-medium truncate">{st.label}</div>
                      </button>
                    ))}
                  </div>

                  <p className="text-xs text-[var(--color-text)] pt-1">
                    <strong className="font-tech text-[var(--color-accent)] mr-1.5">
                      Stage {QAI_MINI_STAGES[activeStage].id}:
                    </strong>
                    {QAI_MINI_STAGES[activeStage].detail}
                  </p>
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-2">
                  {(flagshipProject.technologies || []).map((tech: any, i: number) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md text-xs font-tech bg-[var(--color-surface-muted)] text-[var(--color-text)] border border-[var(--color-border)]"
                    >
                      {typeof tech === 'string' ? tech : tech.name}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleOpenProject(flagshipProject)}
                    className="px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-accent-ink)] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-all hover:-translate-y-0.5"
                  >
                    <span>Explore Full Architecture</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {flagshipProject.liveUrl && (
                    <a
                      href={flagshipProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(flagshipProject)}
                      className="px-4 py-2 rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-border)] text-[var(--color-text)] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {flagshipProject.githubUrl && (
                    <a
                      href={flagshipProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(flagshipProject)}
                      className="px-4 py-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] hover:bg-[var(--color-surface-muted)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Metrics Panel */}
              <div className="lg:col-span-5 rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <p className="font-tech text-[11px] uppercase tracking-wider text-[var(--color-accent)]">
                    Test Dataset Evaluation
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Project-reported benchmarks across clinical validation splits
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <div className="font-tech text-lg sm:text-xl font-bold text-[var(--color-text)]">98.40%</div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Binary Triage</div>
                  </div>
                  <div className="p-3.5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <div className="font-tech text-lg sm:text-xl font-bold text-[var(--color-text)]">83.77%</div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Four-Class Accuracy</div>
                  </div>
                  <div className="p-3.5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <div className="font-tech text-lg sm:text-xl font-bold text-[var(--color-text)]">89.40%</div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Malignancy F1</div>
                  </div>
                  <div className="p-3.5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <div className="font-tech text-lg sm:text-xl font-bold text-[var(--color-text)]">&lt; 2.5s</div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">End-to-End Latency</div>
                  </div>
                </div>

                <p className="text-[11px] text-[var(--color-text-muted)] leading-snug">
                  * Project-reported evaluation metrics on test datasets; not a substitute for clinical diagnosis.
                </p>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      )}

      {/* 2. Secondary Projects Grid */}
      {standardProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {standardProjects.map((project, idx) => (
            <motion.div
              key={project.id || idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="h-full"
            >
              <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-md font-tech text-[11px] bg-[var(--color-surface-muted)] text-[var(--color-accent)]">
                      {project.category || 'Engineering'}
                    </span>
                    <span className="font-tech text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
                      {project.status === 'COMPLETED' ? 'Completed' : 'In Progress'}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight leading-snug text-[var(--color-text)]">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-xs sm:text-sm font-medium text-[var(--color-accent-secondary)]">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-[var(--color-text-muted)] leading-[1.6]">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(project.technologies || []).map((tech: any, tIdx: number) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-tech bg-[var(--color-surface-muted)] text-[var(--color-text-muted)] border border-[var(--color-border)]"
                      >
                        {typeof tech === 'string' ? tech : tech.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--color-border)]">
                  <button
                    type="button"
                    onClick={() => handleOpenProject(project)}
                    className="text-xs sm:text-sm font-medium text-[var(--color-accent)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(project)}
                      className="text-xs sm:text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] inline-flex items-center gap-1 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Demo</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(project)}
                      className="ml-auto text-xs sm:text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
