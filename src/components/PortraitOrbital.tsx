import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Cpu, Layers, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const PortraitOrbital: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothX = useSpring(px, { stiffness: 110, damping: 20 });
  const smoothY = useSpring(py, { stiffness: 110, damping: 20 });

  const badgeShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const badgeShiftY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const inverseShiftX = useTransform(smoothX, [-1, 1], [10, -10]);
  const inverseShiftY = useTransform(smoothY, [-1, 1], [8, -8]);

  useEffect(() => {
    if (prefersReduced || !svgRef.current) return;
    const paths = svgRef.current.querySelectorAll('.orbital-stroke');
    const dots = svgRef.current.querySelectorAll('.orbital-dot');

    anime({
      targets: paths,
      strokeDashoffset: [anime.setDashoffset, 0],
      easing: 'easeInOutSine',
      duration: 1900,
      delay: anime.stagger(240),
    });

    anime({
      targets: dots,
      scale: [0.75, 1.35],
      opacity: [0.5, 1],
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutQuad',
      duration: 1600,
      delay: anime.stagger(300),
    });
  }, [prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    px.set(nx);
    py.set(ny);
  };

  const handleMouseLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[460px] flex-col items-center justify-center py-4 sm:py-6 select-none"
    >
      {/* Backlit rose-lavender sculptural halo */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 45% 40%, rgba(235, 165, 184, 0.52), rgba(188, 171, 232, 0.42) 55%, transparent 80%)',
        }}
      />

      {/* Animated SVG telemetry rings */}
      <svg
        ref={svgRef}
        viewBox="0 0 420 420"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="roseOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b8536b" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#8b74bd" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#d88fa0" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        <circle
          cx="210"
          cy="210"
          r="192"
          fill="none"
          stroke="url(#roseOrbitGrad)"
          strokeWidth="1.2"
          strokeDasharray="6 7"
          className="orbital-stroke"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="184"
          ry="136"
          transform="rotate(-18 210 210)"
          fill="none"
          stroke="rgba(184, 83, 107, 0.34)"
          strokeWidth="1.4"
          className="orbital-stroke"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="178"
          ry="124"
          transform="rotate(24 210 210)"
          fill="none"
          stroke="rgba(124, 103, 178, 0.28)"
          strokeWidth="1.2"
          className="orbital-stroke"
        />

        <circle cx="54" cy="138" r="4.5" fill="#b8536b" className="orbital-dot" />
        <circle cx="364" cy="126" r="4" fill="#7c67b2" className="orbital-dot" />
        <circle cx="350" cy="316" r="4.5" fill="#b8536b" className="orbital-dot" />
      </svg>

      {/* Main Portrait Frame */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[276px] sm:w-[310px] rounded-[2.4rem] p-2.5 glass-surface shadow-[0_32px_70px_-24px_rgba(130,55,79,0.28)]"
      >
        <div className="relative overflow-hidden rounded-[1.95rem] bg-[#f4e7eb]">
          <img
            src={PROFILE.portraitUrl}
            alt="Davana Hiremath H S — AI Systems & Backend Engineer"
            className="aspect-[4/4.35] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1b1620]/60 via-[#1b1620]/15 to-transparent"
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl bg-white/90 px-3.5 py-2 backdrop-blur-md border border-white/80">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#963c53]">
                AI &amp; Backend
              </p>
              <p className="text-xs font-semibold text-[#1b1620]">
                Mangalore, IN · B.E. CSE
              </p>
            </div>
            <span className="rounded-full bg-[#f5e6ea] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#963c53]">
              8.53 CGPA
            </span>
          </div>
        </div>
      </motion.div>

      {/* Floating Glass Tech Pill 1 - Top Left (desktop/tablet orbital) */}
      <motion.div
        style={prefersReduced ? undefined : { x: badgeShiftX, y: badgeShiftY }}
        className="animate-float-slow hidden sm:flex absolute top-2 -left-4 z-20 items-center gap-2 rounded-2xl glass-surface px-3.5 py-2 text-xs font-semibold text-[#1b1620]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#f5e6ea] text-[#963c53]">
          <Workflow className="h-3.5 w-3.5" />
        </span>
        <span>Multi-Agent DAGs</span>
      </motion.div>

      {/* Floating Glass Tech Pill 2 - Top Right */}
      <motion.div
        style={prefersReduced ? undefined : { x: inverseShiftX, y: badgeShiftY }}
        className="animate-float-slow hidden sm:flex absolute top-8 -right-6 z-20 items-center gap-2 rounded-2xl glass-surface px-3.5 py-2 text-xs font-semibold text-[#1b1620]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#eee9f8] text-[#6c57a6]">
          <Cpu className="h-3.5 w-3.5" />
        </span>
        <span>FastAPI · LLM Router</span>
      </motion.div>

      {/* Floating Glass Tech Pill 3 - Mid-Lower Left (above caption pill) */}
      <motion.div
        style={prefersReduced ? undefined : { x: inverseShiftX, y: inverseShiftY }}
        className="animate-float-slow hidden sm:flex absolute bottom-24 -left-7 z-20 items-center gap-2 rounded-2xl glass-surface px-3.5 py-2 text-xs font-semibold text-[#1b1620]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#f5e6ea] text-[#963c53]">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
        <span>AES-256-GCM · RBAC</span>
      </motion.div>

      {/* Floating Glass Tech Pill 4 - Mid-Lower Right (above caption pill) */}
      <motion.div
        style={prefersReduced ? undefined : { x: badgeShiftX, y: inverseShiftY }}
        className="animate-float-slow hidden sm:flex absolute bottom-20 -right-5 z-20 items-center gap-2 rounded-2xl glass-surface px-3.5 py-2 text-xs font-semibold text-[#1b1620]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#eee9f8] text-[#6c57a6]">
          <Layers className="h-3.5 w-3.5" />
        </span>
        <span className="flex items-center gap-1">
          AWS &amp; Docker <Sparkles className="h-3 w-3 text-[#b8536b]" />
        </span>
      </motion.div>

      {/* Mobile-only clean 2x2 capability pills below portrait (no overlap) */}
      <div className="mt-4 grid w-full max-w-[310px] grid-cols-2 gap-2 sm:hidden">
        <div className="flex items-center gap-1.5 rounded-2xl glass-surface px-3 py-2 text-[11px] font-semibold text-[#1b1620]">
          <Workflow className="h-3.5 w-3.5 shrink-0 text-[#963c53]" />
          <span className="truncate">Multi-Agent DAGs</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-2xl glass-surface px-3 py-2 text-[11px] font-semibold text-[#1b1620]">
          <Cpu className="h-3.5 w-3.5 shrink-0 text-[#6c57a6]" />
          <span className="truncate">FastAPI · Router</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-2xl glass-surface px-3 py-2 text-[11px] font-semibold text-[#1b1620]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#963c53]" />
          <span className="truncate">AES-256 · RBAC</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-2xl glass-surface px-3 py-2 text-[11px] font-semibold text-[#1b1620]">
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#6c57a6]" />
          <span className="truncate">AWS &amp; Docker</span>
        </div>
      </div>
    </div>
  );
};
