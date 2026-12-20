# Scope and decisions

This is the entry point to the specification. It records what the app must do and what has been decided.

| File | Covers |
|---|---|
| `decisions.md` | Scope, decisions and their status |
| `calculations.md` | Formulas, rounding, validation and test values |
| `ui.md` | Layout, colors, chart, text and translations |
| `architecture.md` | Technology, code structure and build order |

## Goal

Build a browser calculator called LeadPredictor that looks and behaves like `Picture1.png`. Given a revenue target, it works out how many customers, leads and prospects a campaign needs, and how they add up month by month.

The picture is the only external requirement. Where it doesn't settle something, the decisions below apply.

## Decisions

Status is **Confirmed** (chosen by the project owner) or **Assumed** (a default that the owner can still change).

| # | Topic | Decision | Status | Date |
|---|---|---|---|---|
| 1 | Technology | React | Confirmed | 2026-12-20 |
| 2 | Languages | English, Bulgarian and German | Confirmed | 2026-12-20 |
| 3 | Currencies | USD and EUR for now | Confirmed | 2026-12-20 |
| 4 | Partial months | Round up | Confirmed | 2026-12-20 |
| 5 | Screen sizes | Responsive layout, no separate phone design | Confirmed | 2026-12-20 |
| 6 | Saving and sharing | None: no stored inputs, share links or hosting | Confirmed | 2026-12-20 |
| 7 | Requirements | `Picture1.png` is the only one | Confirmed | 2026-12-20 |
| 8 | Specifications | Kept in `docs/*.md`, read before and updated with every decision change | Confirmed | 2026-12-20 |
| 9 | Build tools | TypeScript, Vite and Vitest | Confirmed | 2026-12-20 |
| 10 | Chart | Hand-written SVG, no chart library | Confirmed | 2026-12-20 |
| 11 | Changing currency | Changes the symbol only, amounts are not converted | Confirmed | 2026-12-20 |
| 12 | Month length | 30 days | Confirmed | 2026-12-20 |
| 13 | Fractions of people | Round up | Confirmed | 2026-12-20 |
| 14 | Starting values | The values shown in the picture | Confirmed | 2026-12-20 |
| 15 | Longest campaign | 120 months, about 10 years | Assumed | 2026-12-20 |
| 16 | Very large results | Shown as an error instead of an inexact number | Assumed | 2026-12-20 |
| 17 | Bulgarian terms | As in the task's formulas 01 and 02: leads are "потенциални клиенти", revenue is "оборот" | Confirmed | 2026-12-20 |
| 18 | Bulgarian word for prospects | "Проспекти", because the known formulas do not name this group | Assumed | 2026-12-20 |
| 19 | German terms | Prospects are "Interessenten", leads are "Leads", customers are "Kunden" | Assumed | 2026-12-20 |

## Out of scope

- Saving inputs between visits, share links and exports
- Hosting or deployment
- Currency conversion and exchange rates
- User accounts or a server

## Changing a decision

1. Read the files in `docs/` that cover the topic.
2. Update the row above, with its new status and date. Add a row for a new decision.
3. Update the details in the other specification files so that none of them contradict each other.
4. Then change the code and its tests.
