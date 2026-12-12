import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Network,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Workflow,
  X,
} from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { BlueprintDiagram } from './BlueprintDiagram';

interface BlueprintModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const BlueprintModal: React.FC<BlueprintModalProps> = ({ project, onClose }) => {
  const prefersReduced = useReducedMotion();
  const SHOW_PREVIEW_SCREENSHOTS = false;

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="blueprint-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1b1620]/45 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-modal-title"
        >
          <motion.div
            key="blueprint-panel"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 18 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-[#b8536b]/20 bg-[#fdf9fa] shadow-[0_40px_90px_-24px_rgba(27,22,32,0.38)]"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[#b8536b]/14 bg-white/85 px-6 py-5 backdrop-blur-md">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#f5e6ea] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#963c53]">
                    ENGINEERING BLUEPRINT
                  </span>
                  <span className="rounded-full bg-[#eee9f8] px-3 py-0.5 text-xs font-semibold text-[#5e4899]">
                    Role: {project.role}
                  </span>
                  <span className="rounded-full border border-[#e3d4da] bg-white px-2.5 py-0.5 text-xs text-[#584e5e]">
                    {project.category}
                  </span>
                </div>
                <h2
                  id="blueprint-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#1b1620]"
                >
                  {project.title}
                </h2>
                <p className="text-sm text-[#584e5e]">{project.tagline}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close blueprint modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#b8536b]/20 bg-white text-[#1b1620] transition-colors hover:bg-[#f5e6ea] hover:text-[#963c53] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Blueprint Body */}
            <div className="overflow-y-auto px-6 py-6 space-y-7">
              {/* 1 & 2: Overview + Problem */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-[#e7d8de] bg-white/85 p-4.5">
                  <h3 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#963c53]">
                    <Sparkles className="h-4 w-4" />
                    1. Project Overview
                  </h3>
                  <p className="text-sm leading-relaxed text-[#584e5e]">
                    {project.overview}
                  </p>
                </section>

                <section className="rounded-2xl border border-[#e7d8de] bg-white/85 p-4.5">
                  <h3 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6c57a6]">
                    <ShieldAlert className="h-4 w-4" />
                    2. Problem Being Solved
                  </h3>
                  <p className="text-sm leading-relaxed text-[#584e5e]">
                    {project.problem}
                  </p>
                </section>
              </div>

              {/* 3: Interactive System Architecture Diagram */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1b1620]">
                  <Network className="h-4 w-4 text-[#b8536b]" />
                  3. System Architecture
                </h3>
                <BlueprintDiagram
                  nodes={project.blueprintNodes}
                  edges={project.blueprintEdges}
                  mode="interactive"
                />
              </section>

              {/* Verified Screenshot if present (temporarily hidden via SHOW_PREVIEW_SCREENSHOTS) */}
              {SHOW_PREVIEW_SCREENSHOTS && project.screenshotUrl && (
                <section className="overflow-hidden rounded-2xl border border-[#e7d8de] bg-white p-3">
                  <img
                    src={project.screenshotUrl}
                    alt={project.screenshotCaption || project.title}
                    className="max-h-72 w-full rounded-xl object-cover object-top border border-[#f0e5e9]"
                  />
                  {project.screenshotCaption && (
                    <p className="mt-2 px-1 font-mono text-[11px] text-[#584e5e]">
                      Verified capture: {project.screenshotCaption}
                    </p>
                  )}
                </section>
              )}

              {/* 4: Technical Workflow */}
              <section className="rounded-2xl border border-[#e7d8de] bg-white/85 p-5">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#963c53]">
                  <Workflow className="h-4 w-4" />
                  4. Technical Workflow
                </h3>
                <ol className="space-y-2.5">
                  {project.workflowSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#584e5e]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f5e6ea] font-mono text-[11px] font-semibold text-[#963c53]">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 5: Components & Responsibilities */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1b1620]">
                  <Layers className="h-4 w-4 text-[#6c57a6]" />
                  5. Components &amp; Responsibilities
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.components.map((comp) => (
                    <div
                      key={comp.name}
                      className="rounded-2xl border border-[#e7d8de] bg-white/90 p-4"
                    >
                      <p className="text-sm font-bold text-[#1b1620]">{comp.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#584e5e]">
                        {comp.responsibility}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-[#6c57a6]">
                        {comp.tech}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6, 7 & 8: Technologies, AI/ML & API Integrations */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-[#e7d8de] bg-white/85 p-4.5">
                  <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#963c53]">
                    <Cpu className="h-4 w-4" />
                    6. Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#e3d1d8] bg-[#fcf7f8] px-2.5 py-1 text-xs font-medium text-[#1b1620]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.aiImplementation && (
                    <div className="mt-4 border-t border-[#efe4e8] pt-3">
                      <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-[#6c57a6]">
                        7. AI / ML Implementation
                      </h4>
                      <p className="text-xs leading-relaxed text-[#584e5e]">
                        {project.aiImplementation}
                      </p>
                    </div>
                  )}
                </section>

                <section className="rounded-2xl border border-[#e7d8de] bg-white/85 p-4.5">
                  <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6c57a6]">
                    <Network className="h-4 w-4" />
                    8. API Integrations
                  </h3>
                  <ul className="space-y-2">
                    {project.apiIntegrations.map((api) => (
                      <li
                        key={api}
                        className="flex items-center gap-2 text-xs text-[#584e5e]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#b8536b]" />
                        <span>{api}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* 9 & 10: My Role & Contributions + Engineering Challenges */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-[#e7d8de] bg-[#fbf5f7] p-4.5">
                  <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#963c53]">
                    <UserCheck className="h-4 w-4" />
                    9. My Role &amp; Contributions ({project.role})
                  </h3>
                  <ul className="space-y-2">
                    {project.contributions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#584e5e]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#963c53]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-[#ddd5ee] bg-[#f7f4fc] p-4.5">
                  <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5e4899]">
                    <ShieldAlert className="h-4 w-4" />
                    10. Engineering Challenges
                  </h3>
                  <ul className="space-y-2">
                    {project.challenges.map((ch, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#584e5e]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6c57a6]" />
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {project.inProgressFeature && (
                <div className="rounded-2xl border border-[#e8d2d9] bg-[#fdf5f7] px-4 py-3 text-xs text-[#584e5e] flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#963c53] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                    In Progress
                  </span>
                  <span>{project.inProgressFeature}</span>
                </div>
              )}

              {project.verifiedOutcomes && project.verifiedOutcomes.length > 0 && (
                <div className="rounded-2xl border border-[#d6e4dc] bg-[#f4faf6] px-4 py-3 text-xs text-[#26543b]">
                  <strong className="font-semibold">Verified Outcome:</strong>{' '}
                  {project.verifiedOutcomes.join(' · ')}
                </div>
              )}

              {project.note && (
                <p className="font-mono text-[11px] text-[#84788b]">{project.note}</p>
              )}
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#b8536b]/14 bg-white/90 px-6 py-4">
              <span className="font-mono text-[11px] text-[#84788b]">
                Press ESC or click outside to close
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#b8536b]/25 bg-white px-4 py-2 text-xs font-semibold text-[#1b1620] transition-colors hover:bg-[#f5e6ea]"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-[#963c53]" />
                    GitHub Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1b1620] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#963c53]"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#f5e6ea] px-4 py-2 text-xs font-semibold text-[#963c53] hover:bg-[#edd2da] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
