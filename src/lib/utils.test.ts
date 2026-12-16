import { describe, expect, it } from 'vitest';
import { cn, isSvg } from './utils';

describe('cn', () => {
  it('lets the later Tailwind class win a conflict', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });

  it('drops falsy values', () => {
    expect(cn('a', false && 'b', undefined, 'c')).toBe('a c');
  });
});

describe('isSvg', () => {
  it('recognises svg files regardless of case', () => {
    expect(isSvg('/logos/udemy.svg')).toBe(true);
    expect(isSvg('/logos/UDEMY.SVG')).toBe(true);
  });

  it('leaves raster images to the optimizer', () => {
    expect(isSvg('/logos/govpath.png')).toBe(false);
    expect(isSvg('/aj-hero.webp')).toBe(false);
  });
});
