import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ExternalLink, GitBranch, Layers } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { BlueprintDiagram } from './BlueprintDiagram';
import { MagneticCard } from './MotionPrimitives';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

// Temporarily disabled while screenshots are being finalized; assets stay intact in public/images/projects/
const SHOW_PROJECT_PREVIEWS = false;

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onInspect }) => {
  return (
    <MagneticCard className="flex h-full flex-col justify-between p-5 sm:p-6">
      <div className="space-y-4">
        {/* Top Role & Category Row (Role prominently at top as required) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5e6ea] px-3 py-1 text-[11px] font-bold tracking-wide text-[#963c53] border border-[#e7c4cf]">
            <Layers className="h-3 w-3" />
            {project.role}
          </span>
          <span className="rounded-full bg-[#eee9f8] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#5e4899]">
            {project.category}
          </span>
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 className="font-display text-2xl font-bold text-[#1b1620] tracking-tight">
            {project.title}
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-[#84788b]">
            {project.tagline}
          </p>
        </div>

        {/* Distinct Visual Treatment per project nature */}
        {SHOW_PROJECT_PREVIEWS && project.screenshotUrl ? (
          <div className="group relative overflow-hidden rounded-2xl border border-[#e8d8de] bg-[#fbf6f8]">
            <img
              src={project.screenshotUrl}
              alt={project.screenshotCaption || project.title}
              className="h-44 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="flex items-center justify-between border-t border-[#eee1e6] bg-white/90 px-3 py-1.5 font-mono text-[10px] text-[#584e5e]">
              <span>Verified Interface</span>
              <span>{project.visualTreatment}</span>
            </div>
          </div>
        ) : (
          <BlueprintDiagram
            nodes={project.blueprintNodes}
            edges={project.blueprintEdges}
            mode="compact"
          />
        )}

        {project.inProgressFeature && (
          <div className="flex items-center gap-2 rounded-2xl border border-[#e8d2d9] bg-[#fdf5f7] px-3 py-2 text-[11px] text-[#584e5e]">
            <span className="shrink-0 rounded-full bg-[#963c53] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
              In Progress
            </span>
            <span className="truncate">{project.inProgressFeature}</span>
          </div>
        )}

        {/* Short Description */}
        <p className="text-sm leading-relaxed text-[#584e5e]">
          {project.shortDescription}
        </p>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#e7d6dc] bg-white/85 px-2.5 py-0.5 text-[11px] font-medium text-[#1b1620]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="rounded-full bg-[#f6eef1] px-2.5 py-0.5 font-mono text-[11px] text-[#84788b]">
              +{project.technologies.length - 6}
            </span>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#b8536b]/12 pt-4">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onInspect(project)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1b1620] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#963c53] cursor-pointer"
        >
          <Compass className="h-3.5 w-3.5" />
          Inspect Blueprint
        </motion.button>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#b8536b]/25 bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-[#1b1620] transition-colors hover:bg-[#f5e6ea]"
          >
            <GitBranch className="h-3.5 w-3.5 text-[#963c53]" />
            GitHub
          </a>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#7c67b2]/30 bg-[#eee9f8]/70 px-3.5 py-2.5 text-xs font-semibold text-[#5e4899] transition-colors hover:bg-[#e3dbf5]"
          >
            Live Demo
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </MagneticCard>
  );
};
