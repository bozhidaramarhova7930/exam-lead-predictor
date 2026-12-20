import { roundPeople } from '../domain/calculator';
import type { Language } from './messages';

/** A whole number of people, rounded up. */
export function formatPeople(value: number, language: Language): string {
  return new Intl.NumberFormat(language).format(roundPeople(value));
}

/** A number that is already exact, such as a chart axis label. */
export function formatNumber(value: number, language: Language): string {
  return new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(value);
}

/** Cards: up to two decimals, without trailing zeros (8%, 12.5%). */
export function formatShare(percentage: number, language: Language): string {
  return `${formatNumber(percentage, language)}%`;
}

/** Sliders: always two decimals (40.00%). */
export function formatRate(percentage: number, language: Language): string {
  const number = new Intl.NumberFormat(language, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(percentage);
  return `${number}%`;
}
