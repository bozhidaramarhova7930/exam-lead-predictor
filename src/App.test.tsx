import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

beforeEach(() => {
  render(<App />);
});
afterEach(cleanup);

function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function card(title: string): string | null {
  return within(screen.getByRole('region', { name: title })).getByRole('paragraph').textContent;
}

describe('App', () => {
  it('starts with the values from the picture', () => {
    expect(screen.getByRole('heading', { name: 'LeadPredictor' })).toBeTruthy();
    expect([card('Prospects'), card('Leads'), card('Customers')]).toEqual(['125', '25', '10']);
    expect(screen.getByText('40.00%')).toBeTruthy();
    expect(screen.getByText('20.00%')).toBeTruthy();
  });

  it('updates the results when an input changes', () => {
    change('Total Revenue', '20000');
    expect([card('Prospects'), card('Leads'), card('Customers')]).toEqual(['250', '50', '20']);

    change('Lead Response Rate', '50');
    expect([card('Prospects'), card('Leads'), card('Customers')]).toEqual(['200', '40', '20']);
  });

  it('shows an error linked to the field, and dashes instead of results', () => {
    change('Avg. Order Value', '0');

    const error = screen.getByRole('alert');
    expect(error.textContent).toBe('Enter a number greater than 0');
    const input = screen.getByLabelText('Avg. Order Value');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe(error.id);
    expect([card('Prospects'), card('Leads'), card('Customers')]).toEqual(['–', '–', '–']);
  });

  it('shows the tooltip from the picture for month 3', () => {
    const row = screen.getByRole('img', {
      name: 'Month #3, Prospects: 63, Leads: 13, Customers: 5',
    });
    expect(screen.queryByText('Month #3')).toBeNull();

    fireEvent.focus(row);
    expect(screen.getByText('Month #3')).toBeTruthy();
    expect(screen.getByText('Prospects: 63')).toBeTruthy();

    fireEvent.blur(row);
    expect(screen.queryByText('Month #3')).toBeNull();
  });

  it('moves between months with the arrow keys', () => {
    const rows = screen.getAllByRole('img');
    expect(rows).toHaveLength(6);
    rows[0]!.focus();
    fireEvent.keyDown(rows[0]!, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(rows[1]);
    fireEvent.keyDown(rows[1]!, { key: 'End' });
    expect(document.activeElement).toBe(rows[5]);
  });

  it('shows no bars while an input is invalid', () => {
    change('Total Revenue', '');
    expect(screen.queryAllByRole('img')).toHaveLength(0);
  });

  it('switches to Bulgarian, including error messages', () => {
    change('Campaign End', '2026-05-08');
    change('Language', 'bg');

    expect(document.documentElement.lang).toBe('bg');
    expect(screen.getByLabelText('Общ оборот')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toBe('Крайната дата трябва да е след началната');
  });

  it('uses the Bulgarian terms of the task for leads and their rate', () => {
    change('Language', 'bg');
    expect([card('Проспекти'), card('Потенциални клиенти'), card('Клиенти')]).toEqual([
      '125',
      '25',
      '10',
    ]);

    // Formula 02: 10 customers * 100 / 50 = 20 leads
    change('Процент на отговорите от потенциални клиенти', '50');
    expect(card('Потенциални клиенти')).toBe('20');
  });

  it('switches to German, including error messages', () => {
    change('Language', 'de');

    expect(document.documentElement.lang).toBe('de');
    expect([card('Interessenten'), card('Leads'), card('Kunden')]).toEqual(['125', '25', '10']);
    change('Antwortquote der Leads', '50');
    expect(card('Leads')).toBe('20');

    change('Durchschn. Bestellwert', '0');
    expect(screen.getByRole('alert').textContent).toBe('Geben Sie eine Zahl größer als 0 ein');
  });

  it('changes only the symbol when the currency changes', () => {
    change('Currency', 'EUR');

    expect(screen.getAllByText('€')).toHaveLength(2);
    expect((screen.getByLabelText('Total Revenue') as HTMLInputElement).value).toBe('10000');
    expect(card('Customers')).toBe('10');
  });
});
