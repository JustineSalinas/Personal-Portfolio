'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BOOKING_HREF } from '@/lib/contact';

/**
 * Fixed to the lower right corner on desktop: a calm availability pill with a
 * single call to action that opens the Cal.com booking page.
 */
export const TalkWidget = () => {
  return (
    <>
      <div className="fixed bottom-4 right-4 z-30 hidden items-center gap-3 rounded-full border border-border bg-background py-1.5 pl-4 pr-1.5 shadow-[0_1px_2px_rgba(17,17,19,0.06),0_8px_24px_-12px_rgba(17,17,19,0.12)] lg:flex">
        <p className="flex items-center gap-2 text-[14px] font-medium text-primary">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available for work
        </p>
        <a
          href={BOOKING_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-9 items-center gap-1 rounded-full bg-primary px-4 text-[14px] font-medium text-background transition-transform hover:-translate-y-[1px] active:translate-y-0 motion-reduce:transition-none"
        >
          Book a call
          <ArrowUpRight
            size={14}
            strokeWidth={2}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </a>
      </div>
    </>
  );
};
