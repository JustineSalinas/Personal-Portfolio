'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FileText, Instagram, Linkedin, Facebook, Mail } from 'lucide-react';
import { portfolioData } from '@/data';
import dynamic from 'next/dynamic';
import { hackathons } from '@/lib/hackathons';

// Only loaded when the Resume pill is first opened, keeping it out of the home bundle.
const ResumeModal = dynamic(() => import('./ResumeModal').then((m) => m.ResumeModal), { ssr: false });

const { personal } = portfolioData;

const socialLinks = [
  {
    name: 'Instagram',
    href: personal.contact.instagram,
    icon: Instagram,
    // Instagram's mark is a gradient, painted through the shared <defs> below.
    stroke: 'url(#social-instagram)',
    tone: 'text-[#d62976]',
  },
  {
    name: 'LinkedIn',
    href: personal.contact.linkedin,
    icon: Linkedin,
    tone: 'text-[#0a66c2] dark:text-[#5aa9f0]',
  },
  {
    name: 'Facebook',
    href: personal.contact.facebook,
    icon: Facebook,
    tone: 'text-[#1877f2] dark:text-[#4599ff]',
  },
  {
    name: 'Email',
    href: `mailto:${personal.contact.email}`,
    icon: Mail,
    tone: 'text-[#ea4335] dark:text-[#f2776c]',
  },
] as {
  name: string;
  href: string;
  icon: typeof Mail;
  tone: string;
  stroke?: string;
}[];

/**
 * Hero block: the full portrait beside the name, title, Resume pill and
 * a medium-weight H1 that states what you build, then a bio paragraph
 * that fades at the bottom, a "More about me" link, a divider, a Current
 * focus row, and a wide three-up stats row. No framed cards; the
 * surrounding page is the sheet of paper and these are typographic blocks.
 */
// Span the count covers; update with the count if the window changes.
const HACKATHON_MONTHS = 8;

export const ProfileHeader = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const stats: { value: string; label: string }[] = [
    { value: String(hackathons.length), label: `Hackathons in ${HACKATHON_MONTHS} months` },
    { value: '2x', label: 'National hackathon podiums' },
    { value: personal.projectsBuilt, label: 'Projects delivered' },
  ];

  return (
    <div id="top">
      {/* Hero. The whole photo stands tall on the left. Beside it the text spans
          the photo's height: name and title at the top, the headline centered,
          Resume at the bottom. On phones the headline drops below the photo row
          so it keeps a readable width. Named grid areas place the same elements
          differently per breakpoint; balanced proportions eliminate awkward gaps. */}
      <div className="grid grid-cols-[140px_1fr] gap-x-4 [grid-template-areas:'photo_identity'_'photo_action'_'headline_headline'] [grid-template-rows:auto_1fr_auto] sm:grid-cols-[220px_1fr] sm:gap-x-7 sm:[grid-template-areas:'photo_identity'_'photo_headline'_'photo_action'] sm:[grid-template-rows:auto_1fr_auto]">
        <div className="group/photo relative aspect-[2/3] overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-500 hover:shadow-xl hover:shadow-black/10 [grid-area:photo]">
          {/* The photo is 2:3 and so is this box, so object-cover shows all of it, uncropped.
              Served as-is (already web-sized, quality 92) so the optimizer cannot soften it. */}
          <Image
            src="/aj-hero.webp"
            alt={personal.name}
            fill
            priority
            unoptimized
            sizes="(min-width: 640px) 220px, 140px"
            className="object-cover transition-transform duration-700 ease-out group-hover/photo:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/photo:scale-100"
          />
        </div>

        <div className="min-w-0 [grid-area:identity]">
          <p className="text-[22px] font-medium leading-tight text-primary sm:text-[26px]">
            {personal.name}
          </p>
          <p className="mt-1 text-[14px] text-muted sm:text-[15px]">{personal.title}</p>

          <nav aria-label="Social links" className="mt-3.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="social-instagram" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0" stopColor="#feda75" />
                  <stop offset="0.35" stopColor="#fa7e1e" />
                  <stop offset="0.65" stopColor="#d62976" />
                  <stop offset="1" stopColor="#962fbf" />
                </linearGradient>
              </defs>
            </svg>
            {socialLinks.map((link) => {
              const Icon = link.icon;
              const isExternal = link.href.startsWith('http');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={link.name}
                  title={link.name}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/60 ${link.tone} transition-all duration-200 hover:-translate-y-0.5 hover:border-current hover:bg-surface active:translate-y-0 active:scale-95 sm:h-9 sm:w-9`}
                >
                  <Icon
                    className="h-[15px] w-[15px] sm:h-4 sm:w-4"
                    strokeWidth={1.75}
                    {...(link.stroke ? { stroke: link.stroke } : {})}
                  />
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-4 self-start [grid-area:action] sm:mt-0 sm:self-end">
          <button
            onClick={() => setIsResumeOpen(true)}
            className="hover-lift group/resume flex h-11 items-center gap-2 rounded-full border border-border-strong px-5 text-[14px] font-medium text-primary hover:bg-surface"
          >
            <FileText
              size={15}
              strokeWidth={1.75}
              className="transition-transform duration-300 ease-out group-hover/resume:-rotate-6 group-hover/resume:scale-110 motion-reduce:transition-none motion-reduce:group-hover/resume:transform-none"
            />
            Resume
          </button>
        </div>

        <h1 className="mt-6 text-[28px] font-medium leading-[1.2] tracking-[-0.01em] text-primary [grid-area:headline] sm:mt-0 sm:self-center sm:text-[31px]">
          Building software that solves real problems for real organizations.
        </h1>
      </div>

      <p className="mt-6 text-[16px] leading-[1.75] text-secondary">
        Every industry runs on something broken that everyone has learned to tolerate. I rethink
        it from first principles and build what replaces it. Not better. Different. I run{' '}
        <a
          href="https://cdgsolutions.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-primary"
        >
          Cascade Development Group
        </a>
        , and I&apos;m open to internships, part-time, and remote roles.
      </p>

      {/* Divider */}
      <div className="mt-8 border-t border-border" />

      {/* Current niche */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="text-[14px] text-muted">Current focus</span>
        <span className="flex h-8 items-center gap-2 rounded-full bg-primary px-3.5 text-[14px] font-medium text-background">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Forward-deployed engineering
        </span>
        <span className="hover-lift flex h-8 cursor-default items-center rounded-full border border-border-strong px-3.5 text-[14px] font-medium text-secondary hover:bg-surface hover:text-primary">
          Project Manager
        </span>
        <span className="hover-lift flex h-8 cursor-default items-center rounded-full border border-border-strong px-3.5 text-[14px] font-medium text-secondary hover:bg-surface hover:text-primary">
          AI Engineer
        </span>
      </div>

      <div className="mt-8 border-t border-border" />

      {/* Big three-up stats */}
      <div className="mt-8 grid grid-cols-3 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="group/stat cursor-default">
            <p className="text-[30px] font-medium leading-tight text-primary transition-transform duration-300 ease-out group-hover/stat:-translate-y-0.5 group-hover/stat:scale-105 motion-reduce:transition-none motion-reduce:group-hover/stat:transform-none origin-left">{s.value}</p>
            <p className="mt-1 text-[14px] text-muted transition-colors duration-200 group-hover/stat:text-primary">{s.label}</p>
          </div>
        ))}
      </div>

      {isResumeOpen && <ResumeModal isOpen onClose={() => setIsResumeOpen(false)} />}
    </div>
  );
};
