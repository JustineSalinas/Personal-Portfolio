'use client';

import React, { useId, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

type Shot = { src: string; alt: string; label: string; width: number; height: number };

/**
 * One product screenshot at a time, at the full width of its card, in a plain
 * browser frame. A segmented control switches between screens and the images
 * cross-fade in place, so the card never changes height.
 */
export const ProductShowcase = ({
  shots,
  url,
  urlLabel,
}: {
  shots: Shot[];
  url?: string;
  urlLabel?: string;
}) => {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className="px-5 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Product screens"
          className="inline-flex rounded-full border border-border bg-surface/60 p-0.5"
        >
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`${id}-panel`}
              onClick={() => setActive(i)}
              className={`h-8 rounded-full px-3.5 text-[13.5px] font-medium transition-colors duration-200 ${
                active === i
                  ? 'bg-primary text-background'
                  : 'text-muted hover:text-primary'
              }`}
            >
              {shot.label}
            </button>
          ))}
        </div>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 items-center gap-1 text-[13.5px] font-medium text-primary hover:text-muted"
          >
            Try the beta
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-border-strong bg-background shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-border bg-surface/70 px-3 py-2">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          {urlLabel && (
            <span className="ml-3 truncate rounded-md bg-background px-2.5 py-0.5 text-[12px] text-muted">
              {urlLabel}
            </span>
          )}
        </div>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="grid">
          {shots.map((shot, i) => (
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 640px) 592px, 100vw"
              aria-hidden={active !== i}
              className={`col-start-1 row-start-1 h-auto w-full transition-opacity duration-300 ease-out motion-reduce:transition-none ${
                active === i ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
