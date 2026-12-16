import React from 'react';
import { portfolioData } from '@/data';

const shortName = (company: string) => company.split('|')[0].trim();
const yearOf = (date: string) => date.match(/\d{4}/)?.[0] ?? '';
const cityOf = (location: string) => location.split(',')[0].trim();

/**
 * Experience as a plain table: year, role, then company and place, one row per
 * job between hairlines. The full detail lives on the Experience page.
 */
export const ExperienceTable = ({ limit = 5 }: { limit?: number }) => (
  <div className="divide-y divide-border border-y border-border">
    {portfolioData.experience
      .filter((item) => !('homeHidden' in item && item.homeHidden))
      .slice(0, limit)
      .map((item) => (
      <div
        key={`${item.company}-${item.date}`}
        className="hover-row grid grid-cols-[48px_1fr] items-baseline gap-x-4 gap-y-0.5 py-3.5 sm:grid-cols-[56px_1fr_auto] sm:gap-x-6"
      >
        <time dateTime={yearOf(item.date)} className="text-[13.5px] tabular-nums text-muted">
          {yearOf(item.date)}
        </time>
        <span className="row-shift text-[15.5px] font-medium text-primary">{item.role}</span>
        <span className="col-start-2 text-[14px] text-muted sm:col-start-auto sm:text-right">
          {shortName(item.company)} · {cityOf(item.location)}
        </span>
      </div>
      ))}
  </div>
);
