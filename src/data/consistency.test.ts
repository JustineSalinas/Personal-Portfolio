import { describe, expect, it } from 'vitest';
import { portfolioData } from './index';

describe('home page numbers agree with each other', () => {
  it('shows the same project count in the hero and in Results', () => {
    const results = portfolioData.personal.results.find((r) => /projects/i.test(r.label));
    expect(results?.value).toBe(portfolioData.personal.projectsBuilt);
  });

  it('keeps the contact email in one place', () => {
    const emails = JSON.stringify(portfolioData).match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [];
    expect(new Set(emails)).toEqual(new Set([portfolioData.personal.contact.email]));
  });
});
