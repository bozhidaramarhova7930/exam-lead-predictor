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

  it('switches to Bulgarian, including error messages', () => {
    change('Campaign End', '2026-05-08');
    change('Language', 'bg');

    expect(document.documentElement.lang).toBe('bg');
    expect(screen.getByLabelText('Общи приходи')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toBe('Крайната дата трябва да е след началната');
  });

  it('changes only the symbol when the currency changes', () => {
    change('Currency', 'EUR');

    expect(screen.getAllByText('€')).toHaveLength(2);
    expect((screen.getByLabelText('Total Revenue') as HTMLInputElement).value).toBe('10000');
    expect(card('Customers')).toBe('10');
  });
});
