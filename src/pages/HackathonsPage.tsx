import React from 'react';
import { Calendar, Compass, GitBranch, MapPin, Trophy, Users } from 'lucide-react';
import { HACKATHONS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { ProjectItem } from '../types/portfolio';
import { MagneticCard, PageTransition, RevealBlock } from '../components/MotionPrimitives';

interface HackathonsPageProps {
  onInspectProject: (project: ProjectItem) => void;
}

export const HackathonsPage: React.FC<HackathonsPageProps> = ({ onInspectProject }) => {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 space-y-10">
        <RevealBlock className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f5e6ea] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#963c53]">
            Hackathons &amp; Buildathons
          </span>
          <h1 className="font-display text-4xl font-bold text-[#1b1620] sm:text-5xl">
            Shipping Under{' '}
            <span className="italic text-kinetic-gradient">Sprint Constraints</span>
          </h1>
          <p className="text-base leading-relaxed text-[#584e5e]">
            Rapid prototyping, multi-agent orchestration, civic AI, travel intelligence, and
            mentored Buildathon projects—each documented strictly with verified event details.
          </p>
        </RevealBlock>

        <div className="space-y-6">
          {HACKATHONS.map((hack, idx) => {
            const linkedProject = hack.linkedProjectId
              ? PROJECTS.find((p) => p.id === hack.linkedProjectId)
              : undefined;

            return (
              <RevealBlock key={hack.id} delay={idx * 0.06}>
                <MagneticCard className="p-6 sm:p-8">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8 space-y-4">
                      {/* Event Meta */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5e6ea] px-3 py-1 text-[11px] font-bold text-[#963c53]">
                          <Trophy className="h-3.5 w-3.5" />
                          {hack.statusLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#584e5e]">
                          <Calendar className="h-3.5 w-3.5 text-[#6c57a6]" />
                          {hack.date}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#84788b]">
                          <MapPin className="h-3.5 w-3.5" />
                          {hack.location}
                        </span>
                      </div>

                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6c57a6]">
                          {hack.eventName} · {hack.organization}
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-bold text-[#1b1620] sm:text-3xl">
                          {hack.projectDeveloped}
                        </h2>
                      </div>

                      {/* Problem & Solution */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-[#ebd9df] bg-white/85 p-4">
                          <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#963c53]">
                            Problem Statement
                          </h3>
                          <p className="text-xs leading-relaxed text-[#584e5e]">
                            {hack.problemStatement}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[#dfd7ef] bg-[#f8f5fd] p-4">
                          <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5e4899]">
                            Solution Overview
                          </h3>
                          <p className="text-xs leading-relaxed text-[#584e5e]">
                            {hack.solutionOverview}
                          </p>
                        </div>
                      </div>

                      {/* Team Contribution */}
                      <div className="rounded-2xl bg-[#fbf5f7] border border-[#eedbe2] p-4">
                        <h3 className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1b1620]">
                          <Users className="h-3.5 w-3.5 text-[#963c53]" />
                          My Team Contribution
                        </h3>
                        <p className="text-xs leading-relaxed text-[#584e5e] sm:text-sm">
                          {hack.teamContribution}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {hack.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#e6d5dc] bg-white px-2.5 py-1 text-[11px] font-medium text-[#1b1620]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Action / Screenshot Column */}
                    <div className="lg:col-span-4 flex flex-col justify-between gap-4 border-t border-[#b8536b]/12 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                      {hack.screenshotUrl ? (
                        <div className="overflow-hidden rounded-2xl border border-[#e7d6dc] bg-white">
                          <img
                            src={hack.screenshotUrl}
                            alt={hack.projectDeveloped}
                            className="h-44 w-full object-cover object-top"
                          />
                          <p className="px-3 py-1.5 font-mono text-[10px] text-[#84788b]">
                            Verified execution capture
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-1 flex-col justify-center rounded-2xl border border-[#e7d6dc] bg-[#fbf6f8] p-5 bg-studio-grid">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#963c53]">
                            Sprint Architecture
                          </p>
                          <p className="mt-2 font-display text-xl font-bold text-[#1b1620]">
                            {hack.projectDeveloped}
                          </p>
                          <p className="mt-1 text-xs text-[#584e5e]">
                            {hack.organization}
                          </p>
                        </div>
                      )}

                      <div className="flex flex-col gap-2">
                        {linkedProject && (
                          <button
                            type="button"
                            onClick={() => onInspectProject(linkedProject)}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1b1620] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#963c53] cursor-pointer"
                          >
                            <Compass className="h-3.5 w-3.5" />
                            Inspect Project Blueprint
                          </button>
                        )}
                        {hack.githubUrl && (
                          <a
                            href={hack.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#b8536b]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#1b1620] transition-colors hover:bg-[#f5e6ea]"
                          >
                            <GitBranch className="h-3.5 w-3.5 text-[#963c53]" />
                            View Repository
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </MagneticCard>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
};
