import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/profile';
import { MagneticCard, PageTransition, RevealBlock } from '../components/MotionPrimitives';

export const SkillsPage: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('all');

  const visibleCategories =
    activeId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeId);

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 space-y-8">
        <RevealBlock className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f5e6ea] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#963c53]">
            Technical Capabilities
          </span>
          <h1 className="font-display text-4xl font-bold text-[#1b1620] sm:text-5xl">
            Engineering Stack &amp;{' '}
            <span className="italic text-kinetic-gradient">Domain Matrix</span>
          </h1>
          <p className="text-base leading-relaxed text-[#584e5e]">
            Every skill listed here is backed by shipped repositories, internships, or verified
            training—grouped by engineering domain with real usage context instead of arbitrary
            percentage bars.
          </p>
        </RevealBlock>

        {/* Interactive Category Tabs */}
        <RevealBlock className="flex flex-wrap items-center gap-1.5 rounded-3xl glass-surface p-3">
          <button
            type="button"
            onClick={() => setActiveId('all')}
            className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeId === 'all' ? 'text-white' : 'text-[#584e5e] hover:text-[#963c53]'
            }`}
          >
            {activeId === 'all' && (
              <motion.span
                layoutId="skill-tab-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#1b1620]"
              />
            )}
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-[#584e5e] hover:text-[#963c53]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#1b1620]"
                  />
                )}
                {cat.title}
              </button>
            );
          })}
        </RevealBlock>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((cat, idx) => (
            <RevealBlock key={cat.id} delay={idx * 0.05}>
              <MagneticCard className="h-full p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3 border-b border-[#b8536b]/12 pb-4">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                      {cat.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#584e5e]">{cat.subtitle}</p>
                  </div>
                  <span
                    className={`rounded-xl p-2 ${
                      cat.accent === 'lavender'
                        ? 'bg-[#eee9f8] text-[#6c57a6]'
                        : 'bg-[#f5e6ea] text-[#963c53]'
                    }`}
                  >
                    <Cpu className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {cat.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-[#ead9df] bg-white/85 p-3 transition-colors hover:border-[#b8536b]/40"
                    >
                      <p className="text-xs font-bold text-[#1b1620]">{skill.name}</p>
                      <p className="mt-1 text-[11px] leading-snug text-[#584e5e]">
                        {skill.context}
                      </p>
                    </div>
                  ))}
                </div>
              </MagneticCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};
