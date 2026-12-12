import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { PageTransition, RevealBlock } from '../components/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectsPageProps {
  onInspectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Multi-Agent',
  'Healthcare & Security',
  'Video & Audio AI',
  'Full-Stack & Mobile',
  'Computer Vision & RL',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onInspectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchCat =
        selectedCategory === 'All' || project.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.role.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 space-y-8">
        <RevealBlock className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f5e6ea] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#963c53]">
            Project Portfolio
          </span>
          <h1 className="font-display text-4xl font-bold text-[#1b1620] sm:text-5xl">
            Projects &amp;{' '}
            <span className="italic text-kinetic-gradient">System Blueprints</span>
          </h1>
          <p className="text-base leading-relaxed text-[#584e5e]">
            Primary projects are highlighted first, followed by secondary projects, hackathon
            builds, and prototypes. Click <strong className="text-[#1b1620]">Inspect Blueprint</strong> on
            any card to explore how the application works and my actual contributions.
          </p>
        </RevealBlock>

        {/* Filter & Search Bar */}
        <RevealBlock className="rounded-3xl glass-surface p-4 space-y-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#584e5e] hover:text-[#963c53]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#1b1620]"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#84788b]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by tech, role, or name..."
                aria-label="Filter projects by technology, role, or name"
                className="w-full rounded-full border border-[#e3d2d8] bg-white/90 py-2 pl-10 pr-4 text-xs text-[#1b1620] placeholder-[#84788b] focus:border-[#b8536b] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-[#84788b]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#963c53]" />
            <span>
              Showing {filtered.length} of {PROJECTS.length} documented projects
            </span>
          </div>
        </RevealBlock>

        {/* Project Grid: Primary Projects First, Secondary Prototypes Below */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl glass-surface p-12 text-center space-y-3">
            <p className="font-display text-2xl font-bold text-[#1b1620]">
              No matching projects found
            </p>
            <p className="text-sm text-[#584e5e]">
              Try clearing your search query or switching back to &quot;All&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="rounded-full bg-[#1b1620] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {filtered.some((p) => p.priority === 'primary') && (
              <section className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-[#1b1620] sm:text-3xl">
                    Primary Projects
                  </h2>
                  <span className="rounded-full bg-[#f5e6ea] px-3 py-1 font-mono text-[11px] font-semibold text-[#963c53]">
                    {filtered.filter((p) => p.priority === 'primary').length} Featured
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {filtered
                    .filter((p) => p.priority === 'primary')
                    .map((project, idx) => (
                      <RevealBlock key={project.id} delay={Math.min(idx * 0.04, 0.2)}>
                        <ProjectCard project={project} onInspect={onInspectProject} />
                      </RevealBlock>
                    ))}
                </div>
              </section>
            )}

            {filtered.some((p) => p.priority !== 'primary') && (
              <section className="space-y-5 pt-4 border-t border-[#b8536b]/14">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#1b1620] sm:text-3xl">
                      Secondary Projects, Studies &amp; Prototypes
                    </h2>
                    <p className="mt-0.5 text-xs text-[#584e5e]">
                      Hackathon experiments, ML model evaluations, assignment prototypes, and smaller collaborations.
                    </p>
                  </div>
                  <span className="rounded-full bg-[#eee9f8] px-3 py-1 font-mono text-[11px] font-semibold text-[#5e4899]">
                    {filtered.filter((p) => p.priority !== 'primary').length} Additional
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {filtered
                    .filter((p) => p.priority !== 'primary')
                    .map((project, idx) => (
                      <RevealBlock key={project.id} delay={Math.min(idx * 0.04, 0.2)}>
                        <ProjectCard project={project} onInspect={onInspectProject} />
                      </RevealBlock>
                    ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </PageTransition>
  );
};
