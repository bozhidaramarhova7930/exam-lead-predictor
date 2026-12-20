/** Formulas and validation. The rules are specified in docs/calculations.md. */

export const DAYS_PER_MONTH = 30;
export const MAX_MONTHS = 120;
export const MIN_RATE = 0.01;
export const MAX_RATE = 100;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Values exactly as the form holds them. Rates are percentages from 0.01 to 100. */
export interface Inputs {
  campaignStart: string;
  campaignEnd: string;
  totalRevenue: string;
  averageOrderValue: string;
  leadResponseRate: number;
  prospectResponseRate: number;
}

export type Field = keyof Inputs;

export type ErrorCode =
  | 'invalidDate'
  | 'endNotAfterStart'
  | 'campaignTooLong'
  | 'resultTooLarge'
  | 'mustNotBeNegative'
  | 'mustBePositive'
  | 'invalidRate';

export type FieldErrors = Partial<Record<Field, ErrorCode>>;

/** Unrounded numbers of people. Use `roundPeople` before showing them. */
export interface People {
  prospects: number;
  leads: number;
  customers: number;
}

export interface MonthResult extends People {
  month: number;
}

export interface Results {
  totals: People;
  /** Each group as a percentage of prospects. */
  percentages: People;
  /** Cumulative values, so the last month equals the totals. */
  months: MonthResult[];
}

export type Evaluation =
  | { ok: true; results: Results }
  | { ok: false; errors: FieldErrors };

export const STARTING_INPUTS: Inputs = {
  campaignStart: '2026-05-08',
  campaignEnd: '2026-11-04',
  totalRevenue: '10000',
  averageOrderValue: '1000',
  leadResponseRate: 40,
  prospectResponseRate: 20,
};

/** Rounds up to whole people, ignoring tiny floating-point errors such as 25.000000000000004. */
export function roundPeople(value: number): number {
  const nearest = Math.round(value);
  return Math.abs(value - nearest) <= nearest * 1e-12 ? nearest : Math.ceil(value);
}

export function evaluate(inputs: Inputs): Evaluation {
  const errors: FieldErrors = {};

  const start = parseDay(inputs.campaignStart);
  const end = parseDay(inputs.campaignEnd);
  const revenue = parseAmount(inputs.totalRevenue);
  const orderValue = parseAmount(inputs.averageOrderValue);

  if (start === null) errors.campaignStart = 'invalidDate';

  let monthCount = 0;
  if (end === null) {
    errors.campaignEnd = 'invalidDate';
  } else if (start !== null) {
    monthCount = Math.ceil((end - start) / DAYS_PER_MONTH);
    if (end <= start) errors.campaignEnd = 'endNotAfterStart';
    else if (monthCount > MAX_MONTHS) errors.campaignEnd = 'campaignTooLong';
  }

  if (revenue === null || revenue < 0) errors.totalRevenue = 'mustNotBeNegative';
  if (orderValue === null || orderValue <= 0) errors.averageOrderValue = 'mustBePositive';
  if (!isValidRate(inputs.leadResponseRate)) errors.leadResponseRate = 'invalidRate';
  if (!isValidRate(inputs.prospectResponseRate)) errors.prospectResponseRate = 'invalidRate';

  if (Object.keys(errors).length > 0 || revenue === null || orderValue === null) {
    return { ok: false, errors };
  }

  const leadRate = inputs.leadResponseRate / 100;
  const prospectRate = inputs.prospectResponseRate / 100;

  const customers = revenue / orderValue;
  const leads = customers / leadRate;
  const prospects = leads / prospectRate;

  if (!(prospects <= Number.MAX_SAFE_INTEGER)) {
    return { ok: false, errors: { totalRevenue: 'resultTooLarge' } };
  }

  const months = Array.from({ length: monthCount }, (_, index) => {
    const month = index + 1;
    return {
      month,
      prospects: (prospects * month) / monthCount,
      leads: (leads * month) / monthCount,
      customers: (customers * month) / monthCount,
    };
  });

  return {
    ok: true,
    results: {
      totals: { prospects, leads, customers },
      percentages: {
        prospects: 100,
        leads: prospectRate * 100,
        customers: prospectRate * leadRate * 100,
      },
      months,
    },
  };
}

/** Turns YYYY-MM-DD into a day number in UTC, or null if it is not a real date. */
function parseDay(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  // Some browsers move impossible dates such as 30 February into the next month.
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return null;
  return date.getTime() / MS_PER_DAY;
}

function parseAmount(value: string): number | null {
  if (value.trim() === '') return null;
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : null;
}

function isValidRate(rate: number): boolean {
  return rate >= MIN_RATE && rate <= MAX_RATE;
}
