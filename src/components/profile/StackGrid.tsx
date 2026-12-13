import React from 'react';
import Image from 'next/image';
import { portfolioData } from '@/data';
import { isSvg } from '@/lib/utils';

/**
 * Real brand marks (Simple Icons, MIT-licensed) keyed by the exact label used
 * in `portfolioData.techStack`. Items with no verifiable official mark —
 * "Prompt Engineering", "RAG (...)", "XGBoost" (no wordmark exists), and the
 * combined "Gemini/Claude API" label — intentionally have none and fall back
 * to a plain text pill rather than guessing at a logo.
 */
const STACK_LOGOS: Record<string, string> = {
  'HTML5': '/logos/stack/html5.svg',
  'CSS3': '/logos/stack/css3.svg',
  'TypeScript': '/logos/stack/typescript.svg',
  'React': '/logos/stack/react.svg',
  'Next.js': '/logos/stack/nextdotjs.svg',
  'Tailwind CSS': '/logos/stack/tailwindcss.svg',
  'Node.js': '/logos/stack/nodedotjs.svg',
  'Express': '/logos/stack/express.svg',
  'Python': '/logos/stack/python.svg',
  'Java': '/logos/stack/java.svg',
  'Supabase': '/logos/stack/supabase.svg',
  'PostgreSQL': '/logos/stack/postgresql.svg',
  'MySQL': '/logos/stack/mysql.svg',
  'Firebase': '/logos/stack/firebase.svg',
  'Clerk': '/logos/stack/clerk.svg',
  'Supabase Auth': '/logos/stack/supabase.svg',
  'Cursor IDE': '/logos/stack/cursor.svg',
  'Claude Code (AI-Assisted Architecture)': '/logos/stack/claude.svg',
  'ONNX': '/logos/stack/onnx.svg',
  'Git': '/logos/stack/git.svg',
  'GitHub': '/logos/stack/github.svg',
  'Figma': '/logos/stack/figma.svg',
  'Notion': '/logos/stack/notion.svg',
  'Vercel': '/logos/stack/vercel.svg',
};

// Marks whose SVG is filled pure white (#FFFFFF).
const WHITE_MARKS = new Set([
  '/logos/stack/cursor.svg',
  '/logos/stack/express.svg',
  '/logos/stack/github.svg',
  '/logos/stack/nextdotjs.svg',
  '/logos/stack/notion.svg',
  '/logos/stack/onnx.svg',
  '/logos/stack/vercel.svg',
]);

export const StackGrid = () => (
  <div className="peek peek-rows rounded-xl border border-border bg-background px-1.5">
    {Object.entries(portfolioData.techStack).map(([category, items]) => (
      <div
        key={category}
        className="peek-item flex flex-col gap-1.5 rounded-lg border-b border-border px-2 py-3 last:border-b-0 hover:bg-surface sm:flex-row sm:items-start sm:gap-4"
      >
        <span className="shrink-0 text-[15px] text-muted sm:w-32 sm:pt-[3px]">{category}</span>
        <div className="flex flex-wrap gap-1.5">
          {items.map((item) => {
            const logo = STACK_LOGOS[item];
            return (
              <span
                key={item}
                className="inline-flex cursor-default items-center gap-1.5 rounded-md border border-border bg-surface py-0.5 pl-2 pr-2 text-[15px] text-secondary transition-colors duration-200 hover:border-primary/25 hover:text-primary"
              >
                {logo && (
                  // No backing tile: coloured marks sit directly on the pill.
                  // The few marks that ship pure white (Next.js, GitHub,
                  // Vercel...) are inverted to black in light mode so they
                  // stay visible, and left white in dark mode.
                  <Image
                    src={logo}
                    alt=""
                    width={14}
                    height={14}
                    unoptimized={isSvg(logo)}
                    className={`h-3.5 w-3.5 shrink-0 object-contain ${
                      WHITE_MARKS.has(logo) ? 'invert dark:invert-0' : ''
                    }`}
                  />
                )}
                {item}
              </span>
            );
          })}
        </div>
      </div>
    ))}
  </div>
);
