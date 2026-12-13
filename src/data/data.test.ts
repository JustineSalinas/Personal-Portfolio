import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { portfolioData } from './index';

describe('portfolio data integrity', () => {
  it('only points at public files that exist', () => {
    const json = JSON.stringify(portfolioData);
    const paths = new Set(
      [...json.matchAll(/"(\/(?:logos|projects|activity|certs|about|gear)\/[^"]+)"/g)].map((m) => m[1]),
    );
    const missing = [...paths].filter((p) => !existsSync(join(process.cwd(), 'public', p)));
    expect(missing).toEqual([]);
  });

  it('gives every case study a unique slug', () => {
    const slugs = portfolioData.projects
      .filter((p) => 'slug' in p)
      .map((p) => (p as { slug: string }).slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('uses https for every demo link', () => {
    const demos = portfolioData.projects
      .map((p) => ('demo' in p ? (p.demo as string | undefined) : undefined))
      .filter((d): d is string => Boolean(d));
    for (const demo of demos) expect(demo.startsWith('https://')).toBe(true);
  });

  it('describes every experience entry fully', () => {
    for (const e of portfolioData.experience) {
      expect(e.role).toBeTruthy();
      expect(e.company).toBeTruthy();
      expect(e.date).toMatch(/\d{4}/);
    }
  });
});
