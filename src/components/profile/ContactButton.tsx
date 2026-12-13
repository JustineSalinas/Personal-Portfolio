'use client';

import React from 'react';
import { CONTACT_HREF } from '@/lib/contact';

/**
 * Call-to-action that opens a Gmail compose window, like the sidebar's Contact
 * button, for pages (like case studies) where the sidebar isn't in reach.
 */
export const ContactButton = ({ children }: { children: React.ReactNode }) => {
  return (
    <a
      href={CONTACT_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className="cta-solid hover-lift group relative inline-flex overflow-hidden rounded-lg bg-accent px-4 py-2.5 text-[16px] font-medium text-background"
    >
      <span className="relative z-10">{children}</span>
    </a>
  );
};
