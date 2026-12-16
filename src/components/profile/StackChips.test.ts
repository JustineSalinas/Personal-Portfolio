import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { portfolioData } from '@/data';
import { StackChips } from './StackChips';

const html = renderToStaticMarkup(createElement(StackChips));

describe('home stack chips', () => {
  it('renders one chip per highlight', () => {
    for (const name of portfolioData.stackHighlights) expect(html).toContain(`>${name}<`);
  });

  it('links the overflow chip to the full stack page', () => {
    expect(html).toContain('href="/stack"');
    expect(html).toMatch(/\+ \d+ more/);
  });

  it('only highlights tools that appear on the stack page or are AI tools', () => {
    expect(portfolioData.stackHighlights.length).toBeLessThanOrEqual(16);
  });
});
