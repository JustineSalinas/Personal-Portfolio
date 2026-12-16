import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ExperienceTable } from './ExperienceTable';

const html = renderToStaticMarkup(createElement(ExperienceTable));

describe('home experience table', () => {
  it('shows five rows, newest first', () => {
    expect(html.match(/hover-row/g)).toHaveLength(5);
    expect(html.indexOf('SNOWTEE')).toBeLessThan(html.indexOf('FlyRank AI'));
  });

  it('leaves out entries marked homeHidden', () => {
    expect(html).not.toContain('PharmaTrack');
  });

  it('respects a custom limit', () => {
    const two = renderToStaticMarkup(createElement(ExperienceTable, { limit: 2 }));
    expect(two.match(/hover-row/g)).toHaveLength(2);
  });
});
