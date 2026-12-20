import { describe, expect, it } from 'vitest';
import {
  evaluate,
  roundPeople,
  STARTING_INPUTS,
  type FieldErrors,
  type Inputs,
  type People,
  type Results,
} from './calculator';

function resultsFor(changes: Partial<Inputs> = {}): Results {
  const evaluation = evaluate({ ...STARTING_INPUTS, ...changes });
  if (!evaluation.ok) throw new Error(`Unexpected errors: ${JSON.stringify(evaluation.errors)}`);
  return evaluation.results;
}

function errorsFor(changes: Partial<Inputs>): FieldErrors {
  const evaluation = evaluate({ ...STARTING_INPUTS, ...changes });
  return evaluation.ok ? {} : evaluation.errors;
}

function rounded({ prospects, leads, customers }: People): number[] {
  return [prospects, leads, customers].map(roundPeople);
}

/** Campaign dates that are the given number of days apart. */
function campaignOf(days: number): Partial<Inputs> {
  const start = '2026-01-01';
  const end = new Date(Date.parse(start) + days * 86_400_000).toISOString().slice(0, 10);
  return { campaignStart: start, campaignEnd: end };
}

describe('the values in the picture', () => {
  it('gives 125 prospects, 25 leads and 10 customers', () => {
    expect(rounded(resultsFor().totals)).toEqual([125, 25, 10]);
  });

  it('gives 100%, 20% and 8%', () => {
    const { prospects, leads, customers } = resultsFor().percentages;
    expect(prospects).toBe(100);
    expect(leads).toBeCloseTo(20);
    expect(customers).toBeCloseTo(8);
  });

  it('gives 63, 13 and 5 in month 3 of 6', () => {
    const { months } = resultsFor();
    expect(months).toHaveLength(6);
    expect(rounded(months[2]!)).toEqual([63, 13, 5]);
  });

  it('reaches the totals in the last month', () => {
    const { months, totals } = resultsFor();
    expect(months.at(-1)).toEqual({ month: 6, ...totals });
  });
});

describe('campaign length', () => {
  it.each([
    [1, 1],
    [30, 1],
    [31, 2],
    [100, 4],
    [180, 6],
    [181, 7],
    [3600, 120],
  ])('counts %i days as %i months', (days, months) => {
    expect(resultsFor(campaignOf(days)).months).toHaveLength(months);
  });

  it('rejects an end date that is not after the start', () => {
    expect(errorsFor(campaignOf(0))).toEqual({ campaignEnd: 'endNotAfterStart' });
    expect(errorsFor(campaignOf(-5))).toEqual({ campaignEnd: 'endNotAfterStart' });
  });

  it('rejects more than 120 months', () => {
    expect(errorsFor(campaignOf(3601))).toEqual({ campaignEnd: 'campaignTooLong' });
  });

  it.each(['', 'soon', '2026-02-30', '2026-13-01'])('rejects the date "%s"', (date) => {
    expect(errorsFor({ campaignStart: date })).toEqual({ campaignStart: 'invalidDate' });
    expect(errorsFor({ campaignEnd: date })).toEqual({ campaignEnd: 'invalidDate' });
  });
});

describe('money', () => {
  it('rounds a partly needed customer up', () => {
    expect(roundPeople(resultsFor({ averageOrderValue: '3000' }).totals.customers)).toBe(4);
  });

  it('gives 0 people every month for a revenue of 0', () => {
    const { months, totals } = resultsFor({ totalRevenue: '0' });
    expect(rounded(totals)).toEqual([0, 0, 0]);
    for (const month of months) expect(rounded(month)).toEqual([0, 0, 0]);
  });

  it.each(['', ' ', '-1', 'abc', '1e999'])('rejects the revenue "%s"', (value) => {
    expect(errorsFor({ totalRevenue: value })).toEqual({ totalRevenue: 'mustNotBeNegative' });
  });

  it.each(['', '0', '-1', 'abc'])('rejects the order value "%s"', (value) => {
    expect(errorsFor({ averageOrderValue: value })).toEqual({ averageOrderValue: 'mustBePositive' });
  });

  it('rejects results that are too large to count exactly', () => {
    expect(errorsFor({ totalRevenue: '1e300' })).toEqual({ totalRevenue: 'resultTooLarge' });
    expect(errorsFor({ totalRevenue: '1e308', averageOrderValue: '1e-10' })).toEqual({
      totalRevenue: 'resultTooLarge',
    });
  });
});

describe('response rates', () => {
  it('needs the same number of everyone at 100%', () => {
    const { totals } = resultsFor({ leadResponseRate: 100, prospectResponseRate: 100 });
    expect(rounded(totals)).toEqual([10, 10, 10]);
  });

  it.each([0, -1, 100.01, Number.NaN])('rejects a rate of %s', (rate) => {
    expect(errorsFor({ leadResponseRate: rate })).toEqual({ leadResponseRate: 'invalidRate' });
    expect(errorsFor({ prospectResponseRate: rate })).toEqual({
      prospectResponseRate: 'invalidRate',
    });
  });
});

it('reports every invalid field at once', () => {
  expect(errorsFor({ campaignStart: '', totalRevenue: '', averageOrderValue: '0' })).toEqual({
    campaignStart: 'invalidDate',
    totalRevenue: 'mustNotBeNegative',
    averageOrderValue: 'mustBePositive',
  });
});

describe('roundPeople', () => {
  it.each([
    [0, 0],
    [0.0000001, 1],
    [3.33, 4],
    [25.000000000000004, 25],
    [24.999999999999996, 25],
    [62.5, 63],
    [1e15, 1e15],
  ])('rounds %d to %d', (value, expected) => {
    expect(roundPeople(value)).toBe(expected);
  });
});
