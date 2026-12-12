import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  GitBranch,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MagneticCard, PageTransition, RevealBlock } from '../components/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [drafted, setDrafted] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const finalBody = encodeURIComponent(
      `Hi Davana,\n\n${message.trim()}\n\nBest regards,\n${name.trim() || 'Visitor'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${finalSubject}&body=${finalBody}`;
    setDrafted(true);
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 space-y-10">
        <RevealBlock className="space-y-3 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#eee9f8] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#5e4899]">
            Contact &amp; Collaboration
          </span>
          <h1 className="font-display text-4xl font-bold text-[#1b1620] sm:text-5xl">
            Let&apos;s Build{' '}
            <span className="italic text-kinetic-gradient">Something Meaningful</span>
          </h1>
          <p className="text-base leading-relaxed text-[#584e5e]">
            If you are hiring for software engineering, backend AI systems, or cloud roles—or
            collaborating on an engineering product—I would love to connect.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <RevealBlock className="lg:col-span-5 space-y-4">
            <MagneticCard className="p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                Direct Channels
              </h2>

              <div className="rounded-2xl border border-[#e7d6dc] bg-white/90 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#963c53]">
                    <Mail className="h-4 w-4" />
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1 rounded-full bg-[#f5e6ea] px-2.5 py-1 text-[11px] font-semibold text-[#963c53] hover:bg-[#edd2da] cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="block font-mono text-xs text-[#1b1620] hover:text-[#963c53] break-all"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="rounded-2xl border border-[#e7d6dc] bg-white/90 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#6c57a6]">
                    <Phone className="h-4 w-4" />
                    Mobile
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="inline-flex items-center gap-1 rounded-full bg-[#eee9f8] px-2.5 py-1 text-[11px] font-semibold text-[#5e4899] hover:bg-[#e3dbf5] cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="block font-mono text-xs text-[#1b1620] hover:text-[#6c57a6]"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#e7d6dc] bg-white/90 p-4 transition-colors hover:bg-[#fbf5f7]"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-[#f5e6ea] p-2.5 text-[#963c53]">
                    <GitBranch className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#1b1620]">GitHub</p>
                    <p className="font-mono text-[11px] text-[#584e5e]">
                      github.com/Davanahs
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#963c53]">Open →</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#e7d6dc] bg-white/90 p-4 transition-colors hover:bg-[#f7f4fc]"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-[#eee9f8] p-2.5 text-[#6c57a6]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#1b1620]">LinkedIn</p>
                    <p className="text-[11px] text-[#584e5e]">Davana Hiremath H S</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#6c57a6]">Connect →</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Davana_Hiremath_HS_Resume.pdf"
                className="flex items-center justify-center gap-2 rounded-full bg-[#1b1620] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#963c53]"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </a>

              <p className="flex items-center gap-1.5 pt-1 text-xs text-[#84788b]">
                <MapPin className="h-3.5 w-3.5 text-[#963c53]" />
                Based in {PROFILE.location}
              </p>
            </MagneticCard>
          </RevealBlock>

          {/* Email Composer */}
          <RevealBlock delay={0.08} className="lg:col-span-7">
            <MagneticCard className="h-full p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#1b1620]">
                Draft a Direct Email
              </h2>
              <p className="mt-1 text-xs text-[#584e5e]">
                Opens your default mail app pre-addressed to{' '}
                <span className="font-mono text-[#1b1620]">{PROFILE.email}</span>.
              </p>

              <form onSubmit={handleComposeMailto} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-[#1b1620]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Founder / Collaborator"
                      className="w-full rounded-2xl border border-[#e3d2d8] bg-white/90 px-4 py-2.5 text-sm text-[#1b1620] placeholder-[#84788b] focus:border-[#b8536b] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-semibold text-[#1b1620]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Software Engineer Role / Project Inquiry"
                      className="w-full rounded-2xl border border-[#e3d2d8] bg-white/90 px-4 py-2.5 text-sm text-[#1b1620] placeholder-[#84788b] focus:border-[#b8536b] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-[#1b1620]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your team, role, or engineering challenge..."
                    className="w-full rounded-2xl border border-[#e3d2d8] bg-white/90 px-4 py-3 text-sm text-[#1b1620] placeholder-[#84788b] focus:border-[#b8536b] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1b1620] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#963c53] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Open in Email App
                  </button>
                  {drafted && (
                    <span className="font-mono text-[11px] text-[#26543b]">
                      Email draft triggered — or copy {PROFILE.email} directly.
                    </span>
                  )}
                </div>
              </form>

              <div className="mt-8 rounded-2xl border border-[#ebd9df] bg-[#fbf5f7] p-4">
                <p className="font-display text-lg font-semibold italic text-[#1b1620]">
                  &ldquo;I enjoy learning new technologies, collaborating with teams, and
                  turning practical ideas into working software.&rdquo;
                </p>
              </div>
            </MagneticCard>
          </RevealBlock>
        </div>
      </div>
    </PageTransition>
  );
};
