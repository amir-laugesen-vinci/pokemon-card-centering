import { describe, expect, it } from 'vitest';
import { evaluatePair, evaluateSideRatios } from './ratio';

describe('ratio evaluation', () => {
  it('accepts front centering up to 60/40', () => {
    expect(evaluatePair(55, 45, 60).status).toBe('ok');
    expect(evaluatePair(60, 40, 60).status).toBe('ok');
    expect(evaluatePair(61, 39, 60).status).toBe('out');
  });

  it('accepts back centering up to 75/25', () => {
    expect(evaluatePair(75, 25, 75).status).toBe('ok');
    expect(evaluatePair(76, 24, 75).status).toBe('out');
  });

  it('requires horizontal and vertical ratios to pass', () => {
    expect(evaluateSideRatios('front', { left: 60, right: 40, top: 50, bottom: 50 }).status).toBe('ok');
    expect(evaluateSideRatios('front', { left: 61, right: 39, top: 50, bottom: 50 }).status).toBe('out');
  });
});
