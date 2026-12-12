import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/hackathons', label: 'Hackathons' },
  { to: '/freelancing', label: 'Freelancing' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full glass-surface px-4 py-2.5 sm:px-5">
        {/* Monogram & Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 shrink-0"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#b8536b] to-[#7c67b2] font-display text-lg font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            {PROFILE.shortMark}
          </span>
          <div className="leading-tight">
            <p className="text-xs font-bold tracking-tight text-[#1b1620]">
              Davana Hiremath H S
            </p>
            <p className="font-mono text-[10px] text-[#84788b]">
              Software Developer · Backend &amp; GenAI
            </p>
          </div>
        </Link>

        {/* Desktop Pill Nav with Shared Layout Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#f8f1f4]/80 p-1 border border-[#b8536b]/10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'text-[#1b1620]'
                    : 'text-[#584e5e] hover:text-[#963c53]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm border border-[#b8536b]/20"
                  />
                )}
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Resume CTA & Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            download="Davana_Hiremath_HS_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#1b1620] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#963c53] hover:shadow-md"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#b8536b]/20 bg-white/90 text-[#1b1620] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl glass-surface p-4 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#1b1620] text-white'
                        : 'bg-white/75 text-[#584e5e] hover:bg-[#f5e6ea] hover:text-[#963c53]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <a
              href={PROFILE.resumeUrl}
              download="Davana_Hiremath_HS_Resume.pdf"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#963c53] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume (PDF)
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
