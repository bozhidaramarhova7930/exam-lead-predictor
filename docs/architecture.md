# Architecture

## Technology

| Part | Choice |
|---|---|
| Interface | React with TypeScript |
| Development and build | Vite |
| Tests | Vitest, with React Testing Library for the interface |
| Package manager | npm |
| Styling | Plain CSS in `src/styles.css`, with the colors from `ui.md` as variables |
| Chart | Hand-written SVG |
| Logo font | Montserrat, bundled with the app |

The app runs entirely in the browser. It has no server, sends no data anywhere and stores nothing.

## Structure

The calculations are separate from the interface, so they can be tested without a browser.

```
src/
  domain/       formulas, validation and month values; no React imports
  i18n/         English, Bulgarian and German text, number formatting
  components/   input fields, sliders, cards and chart
  App.tsx       holds the inputs and passes results to the components
```

Data flows one way:

1. `App` holds the raw input values, the language and the currency.
2. `evaluate` in `domain/calculator.ts` turns the raw values into either results or a list of field errors.
3. The components only display what they receive. None of them contain the formulas.

Results are calculated on each render and not kept in state, so they cannot get out of step with the inputs.

`evaluate` returns errors as codes, not sentences. `i18n/messages.ts` turns a code into text in the current language. The `Messages` type makes the build fail if a language is missing any text.

Results stay unrounded until they are shown. `i18n/format.ts` does the rounding for display.

`components/chartScale.ts` chooses the axis steps and how many month labels fit. `MonthlyChart` measures its own width, so that the chart fills the space without stretching its text.
