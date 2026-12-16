import { describe, expect, it } from 'vitest';
import { portfolioData } from '@/data';
import sitemap from './sitemap';

const urls = sitemap().map((entry) => entry.url);

describe('sitemap', () => {
  it('lists the home page first at top priority', () => {
    expect(urls[0]).toBe('https://ajsalinas.vercel.app');
    expect(sitemap()[0].priority).toBe(1);
  });

  it('includes every case study page', () => {
    const slugs = portfolioData.projects
      .filter((p) => 'slug' in p && 'caseStudy' in p)
      .map((p) => (p as { slug: string }).slug);
    for (const slug of slugs) expect(urls).toContain(`https://ajsalinas.vercel.app/work/${slug}`);
  });

  it('has no duplicate URLs', () => {
    expect(new Set(urls).size).toBe(urls.length);
  });
});
