import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Compass,
  Download,
  GraduationCap,
  HeartHandshake,
  Languages,
  Lightbulb,
  MapPin,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MagneticCard, PageTransition, RevealBlock } from '../components/MotionPrimitives';

export const AboutPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 space-y-12">
        {/* Header + Portrait Split */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f5e6ea] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#963c53]">
              About Me
            </span>
            <h1 className="font-display text-4xl font-bold text-[#1b1620] sm:text-5xl">
              Curious builder focused on{' '}
              <span className="italic text-kinetic-gradient">software, backend &amp; Generative AI</span>.
            </h1>
            <p className="text-base leading-relaxed text-[#584e5e] sm:text-lg">
              {PROFILE.aboutJourney.whoIAm}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full glass-surface px-4 py-2 text-xs font-semibold text-[#1b1620]">
                <MapPin className="h-3.5 w-3.5 text-[#963c53]" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full glass-surface px-4 py-2 text-xs font-semibold text-[#1b1620]">
                <GraduationCap className="h-3.5 w-3.5 text-[#6c57a6]" />
                CGPA {PROFILE.education.cgpa} · {PROFILE.education.duration}
              </span>
              <a
                href={PROFILE.resumeUrl}
                download="Davana_Hiremath_HS_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1b1620] px-4 py-2 text-xs font-semibold text-white hover:bg-[#963c53] transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-5">
            <MagneticCard className="p-4">
              <div className="overflow-hidden rounded-[1.5rem] bg-[#f4e6ea]">
                <img
                  src={PROFILE.portraitUrl}
                  alt="Davana Hiremath H S"
                  className="aspect-[4/4.2] w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 py-1">
                <div>
                  <p className="text-sm font-bold text-[#1b1620]">{PROFILE.name}</p>
                  <p className="text-xs text-[#584e5e]">{PROFILE.education.institution}</p>
                </div>
                <span className="rounded-full bg-[#eee9f8] px-3 py-1 font-mono text-[11px] font-semibold text-[#5e4899]">
                  B.E. CSE
                </span>
              </div>
            </MagneticCard>
          </RevealBlock>
        </div>

        {/* Problem Solving, Interests & Direction */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <RevealBlock>
            <MagneticCard className="h-full p-6 space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f5e6ea] text-[#963c53]">
                <Lightbulb className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                Hands-On Experience
              </h2>
              <p className="text-sm leading-relaxed text-[#584e5e]">
                {PROFILE.aboutJourney.approach}
              </p>
            </MagneticCard>
          </RevealBlock>

          <RevealBlock delay={0.06}>
            <MagneticCard className="h-full p-6 space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#eee9f8] text-[#6c57a6]">
                <HeartHandshake className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                Curiosity &amp; Collaboration
              </h2>
              <p className="text-sm leading-relaxed text-[#584e5e]">
                {PROFILE.aboutJourney.whatIEnjoy}
              </p>
            </MagneticCard>
          </RevealBlock>

          <RevealBlock delay={0.12}>
            <MagneticCard className="h-full p-6 space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f5e6ea] text-[#963c53]">
                <Rocket className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                Looking Ahead
              </h2>
              <p className="text-sm leading-relaxed text-[#584e5e]">
                {PROFILE.aboutJourney.futureDirection}
              </p>
            </MagneticCard>
          </RevealBlock>
        </div>

        {/* Languages & Personal Interests */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-4">
            <MagneticCard className="h-full p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#eee9f8] text-[#6c57a6]">
                  <Languages className="h-4 w-4" />
                </span>
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#6c57a6]">
                    Communication
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                    Languages
                  </h2>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#584e5e]">
                Languages I can communicate in across teams, presentations, and everyday conversations:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-[#e3d2d8] bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#1b1620]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </MagneticCard>
          </RevealBlock>

          <RevealBlock delay={0.06} className="lg:col-span-8">
            <MagneticCard className="h-full p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#f5e6ea] text-[#963c53]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#963c53]">
                    Beyond Code
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                    Personal Interests
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROFILE.personalInterests.map((interest) => (
                  <div
                    key={interest.title}
                    className="rounded-2xl border border-[#e9d9df] bg-white/85 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-bold text-[#1b1620]">
                        {interest.title}
                      </h3>
                      <span className="rounded-full bg-[#f5e6ea] px-2 py-0.5 font-mono text-[10px] font-medium text-[#963c53]">
                        {interest.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#584e5e]">
                      {interest.description}
                    </p>
                  </div>
                ))}
              </div>
            </MagneticCard>
          </RevealBlock>
        </section>

        {/* Academic Education Card */}
        <RevealBlock>
          <div className="rounded-3xl glass-surface p-6 sm:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#6c57a6]">
                Education
              </span>
              <h2 className="font-display text-2xl font-bold text-[#1b1620] sm:text-3xl">
                {PROFILE.education.degree}
              </h2>
              <p className="text-sm text-[#584e5e]">
                {PROFILE.education.institution} · {PROFILE.education.duration}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-[#f5e6ea] px-5 py-3 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#963c53]">
                  Cumulative GPA
                </p>
                <p className="font-display text-3xl font-bold text-[#1b1620]">
                  {PROFILE.education.cgpa}
                </p>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1b1620] px-5 py-3 text-xs font-semibold text-white hover:bg-[#963c53] transition-colors"
              >
                <Compass className="h-4 w-4" />
                Inspect My Work
              </Link>
            </div>
          </div>
        </RevealBlock>

        {/* Certifications */}
        <section className="space-y-5">
          <RevealBlock className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#963c53]">
                Verified Credentials
              </span>
              <h2 className="font-display text-3xl font-bold text-[#1b1620]">
                Certifications &amp; Programs
              </h2>
            </div>
            <Link
              to="/experience"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6c57a6]"
            >
              See Internships <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.certifications.map((cert, idx) => (
              <RevealBlock key={cert.title} delay={idx * 0.05}>
                <MagneticCard className="h-full p-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-xl bg-[#eee9f8] p-2 text-[#6c57a6]">
                      <Award className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-[#f5e6ea] px-2.5 py-0.5 text-[11px] font-semibold text-[#963c53]">
                      {cert.issuer}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#1b1620]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#584e5e]">
                    {cert.focus}
                  </p>
                </MagneticCard>
              </RevealBlock>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
