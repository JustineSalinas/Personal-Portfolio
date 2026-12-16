import { describe, expect, it } from 'vitest';
import robots from './robots';

describe('robots', () => {
  it('keeps API routes out of search results', () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(rules.disallow).toContain('/api/');
  });

  it('points crawlers at the sitemap', () => {
    expect(robots().sitemap).toBe('https://ajsalinas.vercel.app/sitemap.xml');
  });
});
