import React from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../data/profile';
import { MagneticCard, PageTransition, RevealBlock } from '../components/MotionPrimitives';

export const ExperiencePage: React.FC = () => {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 space-y-10">
        <RevealBlock className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#eee9f8] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#5e4899]">
            2 Internships + 1 Training Program
          </span>
          <h1 className="font-display text-4xl font-bold text-[#1b1620] sm:text-5xl">
            Internships &amp;{' '}
            <span className="italic text-kinetic-gradient">Training Experience</span>
          </h1>
          <p className="text-base leading-relaxed text-[#584e5e]">
            Practical exposure through two technical internships (Ktrix Solutions and Net2Next
            Technologies) and a structured AWS Cloud Computing training program at Elewayte.
          </p>
        </RevealBlock>

        {/* Animated Editorial Timeline */}
        <div className="relative space-y-8 before:absolute before:left-5 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#b8536b] before:via-[#8b74bd] before:to-[#e9d5dc] md:before:left-8">
          {EXPERIENCES.map((exp, idx) => (
            <RevealBlock key={exp.id} delay={idx * 0.08}>
              <div className="relative pl-14 md:pl-20">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-2 top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-md md:left-[18px] ${
                    idx === 0
                      ? 'bg-[#b8536b] text-white'
                      : idx === 1
                      ? 'bg-[#7c67b2] text-white'
                      : 'bg-[#1b1620] text-white'
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                </span>

                <MagneticCard className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#b8536b]/12 pb-5">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold ${
                            exp.type === 'Internship'
                              ? 'bg-[#f5e6ea] text-[#963c53]'
                              : 'bg-[#eee9f8] text-[#5e4899]'
                          }`}
                        >
                          {exp.type}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#584e5e]">
                          <Calendar className="h-3.5 w-3.5 text-[#963c53]" />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#84788b]">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl font-bold text-[#1b1620] sm:text-3xl">
                        {exp.role} — {exp.organization}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#584e5e] sm:text-base">
                    {exp.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#963c53]">
                        Responsibilities
                      </h3>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#584e5e] sm:text-sm">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b8536b]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#6c57a6]">
                        Key Contributions
                      </h3>
                      <ul className="space-y-2">
                        {exp.contributions.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#584e5e] sm:text-sm">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6c57a6]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[#b8536b]/12 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#e5d4db] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1b1620]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-2xl bg-[#fbf5f7] px-3.5 py-2 text-xs text-[#963c53] border border-[#ecd5dd]">
                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        <span>{exp.verifiedOutcome}</span>
                      </div>
                    </div>

                    {exp.separateProjectStack && (
                      <div className="rounded-2xl border border-[#dfd7ef] bg-[#f8f5fd] p-4 space-y-2">
                        <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5e4899]">
                          {exp.separateProjectStack.title}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.separateProjectStack.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#d6cceb] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1b1620]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </MagneticCard>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};
