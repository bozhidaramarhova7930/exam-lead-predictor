import { describe, expect, it } from 'vitest';
import { axisTicks, monthLabelStep } from './chartScale';

describe('axisTicks', () => {
  it('matches the picture for 125 prospects', () => {
    expect(axisTicks(125, 6)).toEqual([0, 20, 40, 60, 80, 100, 120]);
  });

  it('never uses fractions of people', () => {
    expect(axisTicks(3, 6)).toEqual([0, 1, 2, 3]);
    expect(axisTicks(0.5, 6)).toEqual([0]);
  });

  it('copes with an empty chart and with very large values', () => {
    expect(axisTicks(0, 6)).toEqual([0]);
    expect(axisTicks(Number.MAX_SAFE_INTEGER, 6).length).toBeLessThan(10);
  });
});

describe('monthLabelStep', () => {
  it('labels every month when there is room, and fewer when there is not', () => {
    expect(monthLabelStep(58, 14)).toBe(1);
    expect(monthLabelStep(8, 14)).toBe(2);
    expect(monthLabelStep(2.9, 14)).toBe(5);
  });
});
