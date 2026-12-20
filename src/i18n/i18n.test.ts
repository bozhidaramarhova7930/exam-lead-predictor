import { describe, expect, it } from 'vitest';
import { formatPeople, formatRate, formatShare } from './format';
import { MESSAGES } from './messages';

describe('number formats', () => {
  it('rounds people up', () => {
    expect(formatPeople(62.5, 'en')).toBe('63');
    expect(formatPeople(1234567, 'en')).toBe('1,234,567');
    expect(formatPeople(1234567, 'de')).toBe('1.234.567');
  });

  it('drops trailing zeros on cards and hides floating-point errors', () => {
    expect(formatShare(0.2 * 0.4 * 100, 'en')).toBe('8%');
    expect(formatShare(12.5, 'en')).toBe('12.5%');
    expect(formatShare(12.5, 'bg')).toBe('12,5%');
    expect(formatShare(12.5, 'de')).toBe('12,5%');
  });

  it('always shows two decimals on sliders', () => {
    expect(formatRate(40, 'en')).toBe('40.00%');
    expect(formatRate(40, 'bg')).toBe('40,00%');
  });
});

describe('messages', () => {
  it('builds the month and people labels', () => {
    expect(MESSAGES.en.monthNumber(3)).toBe('Month #3');
    expect(MESSAGES.bg.monthNumber(3)).toBe('Месец №3');
    expect(MESSAGES.en.people('20')).toBe('20 people');
    expect(MESSAGES.bg.people('20')).toBe('20 души');
    expect(MESSAGES.de.monthNumber(3)).toBe('Monat 3');
    expect(MESSAGES.de.people('20')).toBe('20 Personen');
  });
});
