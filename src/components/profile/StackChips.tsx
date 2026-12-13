import React from 'react';
import Link from 'next/link';
import { portfolioData } from '@/data';

const total = Object.values(portfolioData.techStack).flat().length;

/**
 * A short, hand-picked row of the tools used most, ending in a dashed chip that
 * says how many more there are and links to the full Stack page.
 */
export const StackChips = () => {
  const shown = portfolioData.stackHighlights;
  const more = total - shown.length;

  return (
    <div className="flex flex-wrap gap-2">
      {shown.map((name) => (
        <span
          key={name}
          className="hover-lift cursor-default rounded-md border border-border-strong px-3 py-1 text-[14px] text-secondary hover:bg-surface hover:text-primary"
        >
          {name}
        </span>
      ))}
      {more > 0 && (
        <Link
          href="/stack"
          className="hover-lift rounded-md border border-dashed border-border-strong px-3 py-1 text-[14px] text-muted hover:bg-surface hover:text-primary"
        >
          + {more} more
        </Link>
      )}
    </div>
  );
};
