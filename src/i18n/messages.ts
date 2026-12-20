/** Interface text. The wording is specified in docs/ui.md. */

import type { ErrorCode } from '../domain/calculator';

export type Language = 'en' | 'bg' | 'de';
export type Currency = 'USD' | 'EUR';

export const LANGUAGES: Record<Language, string> = {
  en: 'English',
  bg: 'Български',
  de: 'Deutsch',
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
};

export interface Messages {
  language: string;
  currency: string;
  currencies: Record<Currency, string>;
  campaignStart: string;
  campaignEnd: string;
  totalRevenue: string;
  averageOrderValue: string;
  leadResponseRate: string;
  prospectResponseRate: string;
  prospects: string;
  leads: string;
  customers: string;
  months: string;
  chartLabel: string;
  monthNumber: (month: number) => string;
  people: (count: string) => string;
  errors: Record<ErrorCode, string>;
}

export const MESSAGES: Record<Language, Messages> = {
  en: {
    language: 'Language',
    currency: 'Currency',
    currencies: { USD: 'US Dollar', EUR: 'Euro' },
    campaignStart: 'Campaign Start',
    campaignEnd: 'Campaign End',
    totalRevenue: 'Total Revenue',
    averageOrderValue: 'Avg. Order Value',
    leadResponseRate: 'Lead Response Rate',
    prospectResponseRate: 'Prospect Response Rate',
    prospects: 'Prospects',
    leads: 'Leads',
    customers: 'Customers',
    months: 'Months',
    chartLabel: 'People needed by month',
    monthNumber: (month) => `Month #${month}`,
    people: (count) => `${count} people`,
    errors: {
      invalidDate: 'Enter a valid date',
      endNotAfterStart: 'The end date must be after the start date',
      campaignTooLong: 'The campaign can last up to 120 months',
      resultTooLarge: 'These values give too many people to show',
      mustNotBeNegative: 'Enter 0 or more',
      mustBePositive: 'Enter a number greater than 0',
      invalidRate: 'Enter a number greater than 0',
    },
  },
  bg: {
    language: 'Език',
    currency: 'Валута',
    currencies: { USD: 'Щатски долар', EUR: 'Евро' },
    campaignStart: 'Начало на кампанията',
    campaignEnd: 'Край на кампанията',
    totalRevenue: 'Общ оборот',
    averageOrderValue: 'Средна стойност на поръчката',
    leadResponseRate: 'Процент на отговорите от потенциални клиенти',
    prospectResponseRate: 'Процент на отговорите от проспекти',
    prospects: 'Проспекти',
    leads: 'Потенциални клиенти',
    customers: 'Клиенти',
    months: 'Месеци',
    chartLabel: 'Необходими хора по месеци',
    monthNumber: (month) => `Месец №${month}`,
    people: (count) => `${count} души`,
    errors: {
      invalidDate: 'Въведете валидна дата',
      endNotAfterStart: 'Крайната дата трябва да е след началната',
      campaignTooLong: 'Кампанията може да продължи до 120 месеца',
      resultTooLarge: 'Тези стойности дават твърде много хора за показване',
      mustNotBeNegative: 'Въведете 0 или повече',
      mustBePositive: 'Въведете число, по-голямо от 0',
      invalidRate: 'Въведете число, по-голямо от 0',
    },
  },
  de: {
    language: 'Sprache',
    currency: 'Währung',
    currencies: { USD: 'US-Dollar', EUR: 'Euro' },
    campaignStart: 'Kampagnenbeginn',
    campaignEnd: 'Kampagnenende',
    totalRevenue: 'Gesamtumsatz',
    averageOrderValue: 'Durchschn. Bestellwert',
    leadResponseRate: 'Antwortquote der Leads',
    prospectResponseRate: 'Antwortquote der Interessenten',
    prospects: 'Interessenten',
    leads: 'Leads',
    customers: 'Kunden',
    months: 'Monate',
    chartLabel: 'Benötigte Personen nach Monat',
    monthNumber: (month) => `Monat ${month}`,
    people: (count) => `${count} Personen`,
    errors: {
      invalidDate: 'Geben Sie ein gültiges Datum ein',
      endNotAfterStart: 'Das Enddatum muss nach dem Startdatum liegen',
      campaignTooLong: 'Die Kampagne kann höchstens 120 Monate dauern',
      resultTooLarge: 'Diese Werte ergeben zu viele Personen für die Anzeige',
      mustNotBeNegative: 'Geben Sie 0 oder mehr ein',
      mustBePositive: 'Geben Sie eine Zahl größer als 0 ein',
      invalidRate: 'Geben Sie eine Zahl größer als 0 ein',
    },
  },
};
