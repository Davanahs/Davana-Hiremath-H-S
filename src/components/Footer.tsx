import React from 'react';
import { Link } from 'react-router-dom';
import { Download, GitBranch, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-[#b8536b]/14 bg-white/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#b8536b] to-[#7c67b2] font-display text-sm font-bold text-white">
              {PROFILE.shortMark}
            </span>
            <span className="font-display text-xl font-bold text-[#1b1620]">
              {PROFILE.name}
            </span>
          </div>
          <p className="text-xs text-[#584e5e]">
            {PROFILE.education.degree} · {PROFILE.education.institution} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#584e5e]">
          <Link to="/projects" className="hover:text-[#963c53] transition-colors">
            Projects
          </Link>
          <span className="text-[#d9c7ce]">·</span>
          <Link to="/hackathons" className="hover:text-[#963c53] transition-colors">
            Hackathons
          </Link>
          <span className="text-[#d9c7ce]">·</span>
          <Link to="/freelancing" className="hover:text-[#963c53] transition-colors">
            Freelancing
          </Link>
          <span className="text-[#d9c7ce]">·</span>
          <Link to="/contact" className="hover:text-[#963c53] transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Davana"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#b8536b]/20 bg-white px-3.5 text-xs font-semibold text-[#1b1620] hover:bg-[#f5e6ea]"
          >
            <Mail className="h-3.5 w-3.5 text-[#963c53]" />
            Email
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#b8536b]/20 bg-white px-3.5 text-xs font-semibold text-[#1b1620] hover:bg-[#f5e6ea]"
          >
            <GitBranch className="h-3.5 w-3.5 text-[#963c53]" />
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#b8536b]/20 bg-white px-3.5 text-xs font-semibold text-[#1b1620] hover:bg-[#f5e6ea]"
          >
            <Linkedin className="h-3.5 w-3.5 text-[#6c57a6]" />
            LinkedIn
          </a>
          <a
            href={PROFILE.resumeUrl}
            download="Davana_Hiremath_HS_Resume.pdf"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#1b1620] px-3.5 text-xs font-semibold text-white hover:bg-[#963c53]"
          >
            <Download className="h-3.5 w-3.5" />
            CV
          </a>
        </div>
      </div>
    </footer>
  );
};
