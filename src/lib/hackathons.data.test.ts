import { describe, expect, it } from 'vitest';
import { portfolioData } from '@/data';
import { hackathons } from './hackathons';

describe('hackathons list', () => {
  it('matches the "8 hackathons" stat shown on the home page', () => {
    expect(hackathons).toHaveLength(8);
    const stat = portfolioData.personal.results.find((r) => /hackathons/i.test(r.label));
    expect(stat?.value).toBe(String(hackathons.length));
  });

  it('gives every entry a title and a badge', () => {
    for (const h of hackathons) {
      expect(h.title).toBeTruthy();
      expect('badge' in h && h.badge).toBeTruthy();
    }
  });

  it('is sorted newest first by start date', () => {
    const dates = hackathons.map((h) => ('startDate' in h && h.startDate) || '').filter(Boolean);
    expect([...dates].sort().reverse()).toEqual(dates);
  });
});
