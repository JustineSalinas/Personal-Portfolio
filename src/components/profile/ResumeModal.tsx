'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { portfolioData } from '@/data';

const { personal } = portfolioData;
const FILE = personal.contact.resumeFile ?? '/ajsalinas-resume.pdf';

const PAGES = [
  { src: '/resume-2026-12-page-1.webp', label: 'Page 1: Summary, Education, Experience & Hackathons' },
  { src: '/resume-2026-12-page-2.webp', label: 'Page 2: Projects, Skills & Certifications' },
];

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Escape to close, trap Tab inside the dialog, and lock the page behind it.
  useEffect(() => {
    if (!isOpen) return;

    // Nothing moves focus into the dialog on its own — without this a
    // keyboard user tabbing after opening it just keeps walking the (visually
    // covered) page behind it and can never reach the dialog's own controls.
    triggerRef.current = document.activeElement as HTMLElement;
    closeButtonRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      triggerRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
    >
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm" />

      <div
        ref={panelRef}
        className="relative z-10 flex h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border bg-surface/50 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-primary">
              <FileText size={16} />
            </div>
            <div>
              <h2 id="resume-modal-title" className="text-[15px] font-semibold text-primary">
                Resume
              </h2>
              {/* Wraps to three lines on a phone and doubles the header height. */}
              <p className="hidden text-[12px] text-muted sm:block">
                {personal.name} · {PAGES.length} pages
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <a
              href={FILE}
              target="_blank"
              rel="noopener noreferrer"
              title="Open the raw PDF"
              className="hover-lift hidden h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-secondary hover:text-primary sm:flex"
            >
              <ExternalLink size={14} />
            </a>
            <a
              href={FILE}
              download
              title="Download PDF"
              className="hover-lift flex h-8 items-center gap-1.5 rounded-lg bg-accent px-2.5 text-[12px] font-medium text-background"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              title="Close"
              className="hover-lift flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-secondary hover:text-primary"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          data-lenis-prevent
          className="flex-1 overflow-auto overscroll-contain bg-surface px-4 py-5 sm:px-6"
        >
          <div className="mx-auto w-full max-w-2xl space-y-6">
            {PAGES.map((page, i) => (
              <figure key={page.src}>
                <figcaption className="mb-2 font-mono text-[12px] text-muted">
                  {page.label}
                </figcaption>
                <div className="overflow-hidden rounded-xl border border-border bg-white shadow-lg shadow-black/10 dark:shadow-black/50">
                  <Image
                    src={page.src}
                    alt={`${personal.name} resume, ${page.label}`}
                    width={2125}
                    height={2750}
                    priority={i === 0}
                    className="block h-auto w-full select-none"
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
