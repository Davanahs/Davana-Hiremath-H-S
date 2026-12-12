import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GitBranch,
  Globe,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { FREELANCE_PROJECTS } from '../data/profile';
import { MagneticCard, PageTransition, RevealBlock } from '../components/MotionPrimitives';

export const FreelancingPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 space-y-10">
        <RevealBlock className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#eee9f8] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#5e4899]">
            Client &amp; Freelance Work
          </span>
          <h1 className="font-display text-4xl font-bold text-[#1b1620] sm:text-5xl">
            Real-World{' '}
            <span className="italic text-kinetic-gradient">Client Case Studies</span>
          </h1>
          <p className="text-base leading-relaxed text-[#584e5e]">
            Production-oriented web development delivered for real businesses—translating client
            brand requirements into responsive, animated, and maintainable web experiences.
          </p>
        </RevealBlock>

        <div className="space-y-8">
          {FREELANCE_PROJECTS.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.08}>
              <MagneticCard className="overflow-hidden p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left Client Story */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5e6ea] px-3 py-1 text-[11px] font-bold text-[#963c53]">
                        <Building2 className="h-3.5 w-3.5" />
                        Client: {item.clientName}
                      </span>
                      <span className="rounded-full bg-[#eee9f8] px-3 py-1 font-mono text-[10.5px] font-medium text-[#5e4899]">
                        {item.category}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-3xl font-bold text-[#1b1620]">
                        {item.projectTitle}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#584e5e] sm:text-base">
                        {item.summary}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#963c53]">
                        Client Requirements
                      </h3>
                      <ul className="space-y-2">
                        {item.clientRequirements.map((req, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#584e5e] sm:text-sm">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b8536b]" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#6c57a6]">
                        My Responsibilities &amp; Deliverables
                      </h3>
                      <ul className="space-y-2">
                        {item.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#584e5e] sm:text-sm">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6c57a6]" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#e6d5dd] bg-[#fbf6f8] p-4 space-y-2">
                      <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1b1620]">
                        <Wrench className="h-3.5 w-3.5 text-[#963c53]" />
                        Technical Decisions
                      </h3>
                      {item.technicalDecisions.map((dec, i) => (
                        <p key={i} className="text-xs leading-relaxed text-[#584e5e]">
                          • {dec}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#e5d4db] bg-white px-3 py-1 text-xs font-medium text-[#1b1620]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Visual Preview & Links */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                    {item.screenshotUrl && (
                      <div className="overflow-hidden rounded-3xl border border-[#e6d5dd] bg-white shadow-sm">
                        <img
                          src={item.screenshotUrl}
                          alt={`${item.clientName} project showcase`}
                          className="h-64 w-full object-cover"
                        />
                        <div className="border-t border-[#f0e4e9] bg-white/95 px-4 py-2.5">
                          <p className="text-xs font-semibold text-[#1b1620]">
                            Verified Client Asset — {item.clientName}
                          </p>
                          <p className="text-[11px] text-[#84788b]">
                            Project gallery photo from the delivered client repository
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="rounded-2xl border border-[#d6e4dc] bg-[#f4faf6] p-4 text-xs text-[#26543b] space-y-1">
                      <p className="flex items-center gap-1.5 font-bold">
                        <Sparkles className="h-3.5 w-3.5" />
                        Verified Outcome
                      </p>
                      <p>{item.outcome}</p>
                    </div>

                    <div className="space-y-2.5">
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1b1620] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#963c53]"
                        >
                          <GitBranch className="h-4 w-4" />
                          Inspect Client Repository
                        </a>
                      )}
                      {item.liveUrl ? (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#b8536b]/25 bg-white px-5 py-3 text-xs font-semibold text-[#1b1620] hover:bg-[#f5e6ea]"
                        >
                          <Globe className="h-4 w-4 text-[#963c53]" />
                          Visit Live Client Site
                        </a>
                      ) : (
                        item.liveUrlStatus && (
                          <div className="rounded-2xl border border-[#e7d6dc] bg-white/85 px-4 py-2.5 text-center font-mono text-[11px] text-[#84788b]">
                            {item.liveUrlStatus}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </MagneticCard>
            </RevealBlock>
          ))}
        </div>

        {/* Invitation Banner */}
        <RevealBlock>
          <div className="rounded-3xl glass-surface p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                Need a custom web application or AI workflow?
              </h2>
              <p className="mt-1 text-sm text-[#584e5e]">
                Let&apos;s discuss architecture, UI/UX engineering, and end-to-end delivery.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1b1620] px-6 py-3 text-xs font-semibold text-white hover:bg-[#963c53] transition-colors shrink-0"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealBlock>
      </div>
    </PageTransition>
  );
};
