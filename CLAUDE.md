# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

`exam-lead-predictor` is a browser calculator that works backwards from a revenue target to the customers, leads and prospects a campaign needs. `Picture1.png` is the visual reference and the only external requirement.

## Specifications come first

The specification lives in `docs/*.md` and is the source of truth for what the app does. Start with `docs/decisions.md`, which says what each file covers.

- Before making or changing any decision about behavior, design or technology, read the relevant files in `docs/`.
- Record every such change in `docs/` first, following "Changing a decision" in `docs/decisions.md`, and then change the code.
- Decisions marked **Confirmed** were made by the project owner. Ask before changing them. Decisions marked **Assumed** are defaults that the owner has not confirmed.
- If the code and the specification disagree, point it out instead of silently picking one.

## Commands

```
npm install
npm run dev          # development server
npm run build        # type check, then build into dist/
npm run typecheck    # type check only
npm test             # all tests once
npm run test:watch   # rerun tests on changes

npx vitest run src/domain/calculator.test.ts   # one file
npx vitest run -t "month 3"                    # tests whose name matches
```

There is no linter.

## Architecture

`docs/architecture.md` describes the structure. The rules that are easy to break:

- All formulas and validation live in `src/domain/calculator.ts`, which must not import React. Components only display what they receive.
- Values stay unrounded until they are shown. Round people only through `formatPeople` or `roundPeople`, which round up and ignore floating-point errors.
- Every visible text goes in `src/i18n/messages.ts` in every language, and in the table in `docs/ui.md`.
- The chart is hand-written SVG. Do not add a chart library (decision 10).

## Branches

Work goes on a small branch per change, which is merged into the feature branch with `--no-ff`. `main` only changes through pull requests.
