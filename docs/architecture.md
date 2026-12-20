# Architecture

**Status: planned.** None of the code described here exists yet. Update this file when it does.

## Technology

| Part | Choice |
|---|---|
| Interface | React with TypeScript |
| Development and build | Vite |
| Tests | Vitest |
| Package manager | npm |
| Styling | Plain CSS, with the colors from `ui.md` as variables |
| Chart | Hand-written SVG |

The app runs entirely in the browser. It has no server, sends no data anywhere and stores nothing.

## Structure

Keep the calculations separate from the interface, so they can be tested without a browser.

```
src/
  domain/       formulas, validation and month values; no React imports
  i18n/         English and Bulgarian text, number formatting
  components/   sidebar, chart, cards, sliders
  App.tsx       holds the inputs and passes results to the components
```

Data flows one way:

1. `App` holds the raw input values, the language and the currency.
2. `domain` turns the raw values into either results or a list of field errors.
3. The components only display what they receive. None of them contain formulas.

Results are calculated on each render and not kept in state, so they cannot get out of step with the inputs.

Field errors are returned as codes, not sentences. `i18n` turns a code into text in the current language.

## Build order

1. Set up the project with Vite, TypeScript and Vitest.
2. Write `domain` with the test values from `calculations.md`.
3. Build the layout, inputs, sliders and cards.
4. Add the chart and its tooltip.
5. Add both languages and both currencies.
6. Add the error messages for invalid input.
7. Compare with `Picture1.png` in a browser, and check the responsive widths from `ui.md`.
8. Update `README.md` and `CLAUDE.md` with the real commands.
