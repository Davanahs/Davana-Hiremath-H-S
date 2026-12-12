import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Compass,
  Download,
  GitBranch,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { ProjectItem } from '../types/portfolio';
import { MagneticCard, PageTransition, RevealBlock } from '../components/MotionPrimitives';
import { PortraitOrbital } from '../components/PortraitOrbital';
import { ProjectCard } from '../components/ProjectCard';

interface HomePageProps {
  onInspectProject: (project: ProjectItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onInspectProject }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const FEATURED_ORDER = ['healthbridge', 'clipforge', 'aura-video-studio', 'traveloop'];
  const featuredProjects = FEATURED_ORDER.map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter((p): p is ProjectItem => Boolean(p));

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-work');
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 lg:pt-14 lg:pb-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Identity & Value Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full glass-surface px-4 py-1.5 text-xs font-semibold text-[#963c53]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b8536b] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b8536b]" />
              </span>
              <span>{PROFILE.subheadline}</span>
            </div>

            <div className="hero-stagger space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#6c57a6]">
                {PROFILE.name}
              </p>
              <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#1b1620] sm:text-5xl lg:text-[3.75rem]">
                Building{' '}
                <span className="italic font-semibold text-kinetic-gradient">
                  Backend Systems
                </span>{' '}
                &amp; Generative AI Applications
              </h1>
            </div>

            <p className="hero-stagger max-w-2xl text-base leading-relaxed text-[#584e5e] sm:text-lg">
              {PROFILE.intro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToFeatured}
                className="inline-flex items-center gap-2 rounded-full bg-[#1b1620] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(27,22,32,0.45)] transition-colors hover:bg-[#963c53] cursor-pointer"
              >
                View My Work
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#b8536b]/25 bg-white/85 px-5 py-3 text-sm font-semibold text-[#1b1620] transition-colors hover:bg-[#f5e6ea]"
              >
                <Compass className="h-4 w-4 text-[#963c53]" />
                Explore Projects
              </Link>

              <a
                href={PROFILE.resumeUrl}
                download="Davana_Hiremath_HS_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#7c67b2]/30 bg-[#eee9f8]/70 px-5 py-3 text-sm font-semibold text-[#5e4899] transition-colors hover:bg-[#e3dbf5]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>

            {/* Direct Identity Links */}
            <div className="hero-stagger flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full glass-surface px-3.5 py-1.5 text-xs font-semibold text-[#1b1620] hover:text-[#963c53]"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#963c53]" />
                GitHub / Davanahs
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full glass-surface px-3.5 py-1.5 text-xs font-semibold text-[#1b1620] hover:text-[#6c57a6]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#6c57a6]" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-full glass-surface px-3.5 py-1.5 text-xs font-semibold text-[#1b1620] hover:text-[#963c53]"
              >
                <Mail className="h-3.5 w-3.5 text-[#963c53]" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right Portrait + Orbital Telemetry Column */}
          <div className="lg:col-span-5">
            <PortraitOrbital />
          </div>
        </div>
      </section>

      {/* ENGINEERING HIGHLIGHTS BENTO STRIP */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <RevealBlock>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl glass-surface p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-[#f5e6ea] p-2 text-[#963c53]">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] text-[#84788b]">2023 – 2027</span>
              </div>
              <p className="mt-3 font-display text-2xl font-bold text-[#1b1620]">
                8.53 CGPA
              </p>
              <p className="mt-1 text-xs text-[#584e5e]">
                B.E. CSE · AJ Institute of Engineering &amp; Technology
              </p>
            </div>

            <div className="rounded-3xl glass-surface p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-[#eee9f8] p-2 text-[#6c57a6]">
                  <Briefcase className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] text-[#84788b]">2025 – 2026</span>
              </div>
              <p className="mt-3 font-display text-2xl font-bold text-[#1b1620]">
                2 Internships + 1 Training Program
              </p>
              <p className="mt-1 text-xs text-[#584e5e]">
                Ktrix Solutions · Net2Next Technologies · Elewayte (AWS Training)
              </p>
            </div>

            <div className="rounded-3xl glass-surface p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-[#f5e6ea] p-2 text-[#963c53]">
                  <Trophy className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] text-[#84788b]">Primary Portfolio</span>
              </div>
              <p className="mt-3 font-display text-2xl font-bold text-[#1b1620]">
                4 Featured Projects
              </p>
              <p className="mt-1 text-xs text-[#584e5e]">
                HealthBridge, ClipForge, Aura AI Video Studio &amp; Traveloop
              </p>
            </div>

            <div className="rounded-3xl glass-surface p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-[#eee9f8] p-2 text-[#6c57a6]">
                  <Award className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] text-[#84788b]">Completed</span>
              </div>
              <p className="mt-3 font-display text-2xl font-bold text-[#1b1620]">
                6 Certifications
              </p>
              <p className="mt-1 text-xs text-[#584e5e]">
                AWS · NPTEL · Google for Startups · Scaler · JPMC Forage · Be10X
              </p>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* BENTO OVERVIEW: ABOUT & CORE ARCHITECTURE STACK */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <RevealBlock className="lg:col-span-5">
            <MagneticCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f5e6ea] px-3 py-1 font-mono text-[11px] font-semibold text-[#963c53]">
                  <Sparkles className="h-3.5 w-3.5" />
                  LEARNING &amp; BUILDING
                </div>
                <h2 className="font-display text-3xl font-bold text-[#1b1620]">
                  Curiosity, teamwork &amp; practical problem-solving.
                </h2>
                <p className="text-sm leading-relaxed text-[#584e5e]">
                  {PROFILE.aboutJourney.approach}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#b8536b]/12">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#963c53] hover:gap-2.5 transition-all"
                >
                  About me, languages &amp; interests
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </MagneticCard>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-7">
            <MagneticCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#eee9f8] px-3 py-1 font-mono text-[11px] font-semibold text-[#5e4899]">
                    <Code2 className="h-3.5 w-3.5" />
                    CORE TECHNICAL STACK
                  </span>
                  <Link
                    to="/skills"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#584e5e] hover:text-[#963c53]"
                  >
                    All Skills <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    { name: 'Python & FastAPI', tag: 'REST APIs & Services' },
                    { name: 'Generative AI', tag: 'Groq · Gemini · OpenRouter' },
                    { name: 'PostgreSQL & Neon', tag: 'SQL · Docker · Schemas' },
                    { name: 'React & Next.js', tag: 'TypeScript · Tailwind' },
                    { name: 'Docker & AWS', tag: 'EC2 · S3 · IAM' },
                    { name: 'PaddleOCR & CV', tag: 'YOLOv12 · ResNet50' },
                    { name: 'FFmpeg & Whisper', tag: 'Media Workflows' },
                    { name: 'JWT & AES-256', tag: 'Auth & Encryption' },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-[#e9d9df] bg-white/85 p-3 transition-colors hover:border-[#b8536b]/40"
                    >
                      <p className="text-xs font-bold text-[#1b1620]">{item.name}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#84788b]">
                        {item.tag}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#b8536b]/12">
                <span className="text-xs text-[#584e5e]">
                  Every project below includes an interactive{' '}
                  <strong className="text-[#1b1620]">Engineering Blueprint</strong> popup.
                </span>
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6c57a6] hover:gap-2.5 transition-all"
                >
                  View Internship Timeline
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </MagneticCard>
          </RevealBlock>
        </div>
      </section>

      {/* FEATURED ENGINEERING CASE STUDIES */}
      <section id="featured-work" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <RevealBlock className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#963c53]">
              <Layers className="h-3.5 w-3.5" />
              Featured Case Studies
            </span>
            <h2 className="font-display text-3xl font-bold text-[#1b1620] sm:text-4xl">
              Primary Projects &amp; Systems
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#b8536b]/25 bg-white/90 px-5 py-2.5 text-xs font-semibold text-[#1b1620] transition-colors hover:bg-[#f5e6ea]"
          >
            View All {PROJECTS.length} Projects
            <ArrowRight className="h-3.5 w-3.5 text-[#963c53]" />
          </Link>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <RevealBlock key={project.id} delay={idx * 0.06}>
              <ProjectCard project={project} onInspect={onInspectProject} />
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* EXPLORE MORE PORTALS */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <RevealBlock>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link to="/hackathons" className="group block">
              <MagneticCard className="p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#963c53]">
                  01 · Dedicated Page
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#1b1620] group-hover:text-[#963c53] transition-colors">
                  Hackathons &amp; Buildathons
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#584e5e]">
                  Official hackathon entries, mentored Buildathon work, and hackathon-related prototypes.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1b1620]">
                  Explore Hackathons <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </MagneticCard>
            </Link>

            <Link to="/freelancing" className="group block">
              <MagneticCard className="p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#6c57a6]">
                  02 · Client Work
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#1b1620] group-hover:text-[#6c57a6] transition-colors">
                  Freelancing Case Studies
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#584e5e]">
                  Collaborative client website developed for Sunshine Infratech.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1b1620]">
                  View Client Case Study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </MagneticCard>
            </Link>

            <Link to="/contact" className="group block">
              <MagneticCard className="p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#963c53]">
                  03 · Connect
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#1b1620] group-hover:text-[#963c53] transition-colors">
                  Let&apos;s Build Together
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#584e5e]">
                  Reach out via email, LinkedIn, GitHub, or download my latest resume PDF.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1b1620]">
                  Get in Touch <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </MagneticCard>
            </Link>
          </div>
        </RevealBlock>
      </section>
    </PageTransition>
  );
};
