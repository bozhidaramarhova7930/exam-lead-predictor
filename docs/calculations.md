# Calculations

The formulas are inferred from `Picture1.png`, which shows results but no formulas. They reproduce every number in it.

## Inputs

| Input | Starting value | Valid when |
|---|---|---|
| Campaign Start | 2026-05-08 | A real date |
| Campaign End | 2026-11-04 | A real date after the start, at most 120 months later |
| Total Revenue | 10000 | 0 or more |
| Avg. Order Value | 1000 | More than 0 |
| Lead Response Rate | 40% | 0.01% to 100% |
| Prospect Response Rate | 20% | 0.01% to 100% |

## Formulas

```
customers = total revenue / average order value
leads     = customers / lead response rate
prospects = leads / prospect response rate

days      = campaign end - campaign start
months    = days / 30, rounded up

month m   = total * m / months        (m = 1 to months)
```

- The monthly values are cumulative: each bar includes the earlier months, and the last month equals the total.
- `days` is the difference between the two dates and does not count the end day itself. The picture's dates are 180 days apart, which gives 6 months. Counting the end day would give 181 days and 7 months.
- Calculate days from UTC dates, so that daylight saving changes cannot add or remove a day.

## Card percentages

Each percentage is a share of prospects, calculated from the rates:

| Card | Percentage |
|---|---|
| Prospects | 100% |
| Leads | prospect response rate |
| Customers | prospect response rate * lead response rate |

Show up to two decimals and drop trailing zeros (`8%`, `12.5%`). Sliders always show two decimals (`40.00%`).

## Rounding

- Keep full precision in all calculations. Round only when showing a number.
- Round people up to a whole number. A target that needs 3.33 customers is only reached with 4. The picture fits this rule, but it fits ordinary rounding too.
- Protect against floating-point error before rounding up, so that 25.000000000000004 shows as 25 and not 26.
- Chart bars use the unrounded values. Tooltips and cards use the rounded ones.

## Invalid input

While any input is invalid:

- Show a message under that field, in the current language.
- Show a dash instead of each card's number and percentage, with an empty progress bar.
- Show the chart without bars.
- Never show `NaN`, `Infinity` or a negative number.

If the number of prospects is too large for JavaScript to count exactly (above 9007199254740991), show an error under Total Revenue.

A revenue of 0 is valid and gives 0 people. The chart must still draw without dividing by zero.

## Test values

With the starting values:

| | Prospects | Leads | Customers |
|---|---|---|---|
| Total | 125 | 25 | 10 |
| Percentage | 100% | 20% | 8% |
| Month 3 tooltip | 63 | 13 | 5 |

Also test:

| Case | Expected |
|---|---|
| 180 days | 6 months |
| 181 days | 7 months |
| 100 days | 4 months |
| 1 day | 1 month |
| End date equal to or before the start | Invalid |
| 3600 days | 120 months |
| 3601 days | Invalid |
| Revenue 10000, order value 3000 | 4 customers |
| Revenue 0 | 0 people in every month |
| Order value 0 | Invalid |
| Empty field | Invalid |
