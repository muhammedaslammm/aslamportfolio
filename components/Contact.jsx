"use client";

import {
  EnvelopeSimple,
  FileText,
  Phone,
  GithubLogo,
  LinkedinLogo,
  ArrowUpRight,
} from "phosphor-react";

import { profile } from "@/data/profile";

export default function Contact() {
  const links = [
    {
      label: "GitHub",
      href: profile.github,
      icon: GithubLogo,
      external: true,
    },
    {
      label: "LinkedIn",
      href: profile.linkedin,
      icon: LinkedinLogo,
      external: true,
    },
    {
      label: "Email",
      href: `mailto:${profile.email}`,
      icon: EnvelopeSimple,
      external: false,
    },
  ].filter((link) => link.href);

  const buttonClass =
    "inline-flex items-center justify-center gap-2 border px-4 py-2.5 text-sm transition-colors";

  return (
    <section id="contact" className="border-t border-line py-7">
      {/* Section heading */}

      {/* Editorial closing */}
      <div className="flex flex-col items-center px-4 py-10 text-center md:py-16">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          What's next
        </span>

        <h3 className="mt-4 text-[clamp(24px,4vw,32px)] font-medium tracking-tight">
          Let's build something useful.
        </h3>

        <p className="mt-3 max-w-[450px] text-sm leading-relaxed text-muted">
          I'm looking forward to new challenges, meaningful projects and
          opportunities to grow as a software developer.
        </p>

        {/* Primary actions */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {profile.resume && (
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass} bg-neutral-100 font-medium text-page hover:bg-neutral-300 `}
            >
              <FileText size={18} />
              View résumé
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            className={`${buttonClass} border-neutral-600 hover:bg-panel`}
          >
            <EnvelopeSimple size={18} />
            Get in touch
            <ArrowUpRight size={14} />
          </a>

          {profile.phone && (
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className={`${buttonClass} border-neutral-600 hover:bg-panel`}
            >
              <Phone size={18} />
              Call me
            </a>
          )}
        </div>
      </div>

      {/* Professional links */}
    </section>
  );
}
