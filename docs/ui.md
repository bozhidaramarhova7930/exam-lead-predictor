# User interface

`Picture1.png` (1234 x 758) is the reference. The app should match it closely at that window size.

## Layout

```
+-----------+--------------------------+-----------+
| Logo      | Chart                    | Prospects |
| Language  |                          | Leads     |
| Currency  |                          | Customers |
| Start     +--------------------------+-----------+
| End       | Lead Response Rate                   |
| Revenue   | Prospect Response Rate               |
| Order val.|                                      |
+-----------+--------------------------------------+
```

- The sidebar is about 295 px wide. The right side fills the remaining space.
- The sidebar, the chart with its cards, and the sliders are three rounded panels with a thin border.

Responsive behavior (decision 5):

| Window width | Layout |
|---|---|
| 1100 px and up | As in the picture |
| 700 to 1099 px | Cards move below the chart, in one row, with smaller text |
| Below 700 px | Everything in one column: inputs, chart, cards, sliders |

The page must not scroll sideways at any width from 320 px up.

## Colors

Sampled from the picture:

| Use | Color |
|---|---|
| Page background, a gradient | `#131a2a` to `#1c2838` |
| Panels, a gradient | `#1a2334` to `#232c3d` |
| Input background | `#293545` |
| Input border | `#4c5566` |
| Grid lines | `#2c3544` |
| Prospects: bar, card, tooltip background | `#656e7d` |
| Leads: bar, card | `#80899a` |
| Customers: bar, card, slider fill, thumb ring | `#b7bdc9` |
| Unfilled slider and progress track | `#4a5666` |
| "Lead" in the logo | `#465769` |

Cards have a soft lighter band across the middle. Card numbers, percentages and progress fills are white. Card titles are dark on the picture's cards. White on the Customers card has low contrast, so keep the text shadow that the picture uses.

## Inputs

- **Language:** English, Bulgarian or German, with a flag. Draw the flags as SVG, because Windows does not show flag emoji.
- **Currency:** `$ US Dollar` or `€ Euro`. The symbol also appears inside the two money fields.
- **Dates:** the browser's own date inputs. The browser chooses the date format, so it may differ from `08-May-2026` in the picture.
- **Sliders:** the track covers 0 to 100%, in steps of 0.01%, with the value below on the right.

Every change updates the results immediately. There is no calculate button.

## Chart

- Horizontal bars, one row per month, with month 1 at the top.
- The three bars in a row overlap and all start at 0: prospects at the back, then leads, then customers. Each is slightly shorter in height than the one behind it.
- The horizontal axis ends at the total number of prospects. Its labels use round steps, such as 0, 20, 40 people.
- The vertical axis is titled "Months" and numbered from 1.
- Grid lines run in both directions.
- The chart keeps its height for long campaigns. Bars get thinner, and month labels are skipped when they would overlap.

Pointing at a row shows a tooltip with the month and its three rounded values:

```
Month #3
Prospects: 63
Leads: 13
Customers: 5
```

The tooltip must also appear when a row is focused with the keyboard or tapped, and stay inside the window. The Tab key reaches the chart once; the arrow, Home and End keys then move between months, and Escape leaves.

## Cards

Each card shows an icon, a title, a percentage, a large number and a progress bar filled to the percentage. The icons are a folder (Prospects), a person (Leads) and a trophy (Customers).

## Text

The Bulgarian terms follow the project owner's task where it names them (decisions 17 and 18). The rest is a draft for the owner to review. In Bulgarian, "потенциални клиенти" always means leads, never prospects. The German text is also a draft for the owner to review (decision 19). The name LeadPredictor is not translated.

| English | Bulgarian | German |
|---|---|---|
| Language | Език | Sprache |
| Currency | Валута | Währung |
| US Dollar | Щатски долар | US-Dollar |
| Euro | Евро | Euro |
| Campaign Start | Начало на кампанията | Kampagnenbeginn |
| Campaign End | Край на кампанията | Kampagnenende |
| Total Revenue | Общ оборот | Gesamtumsatz |
| Avg. Order Value | Средна стойност на поръчката | Durchschn. Bestellwert |
| Lead Response Rate | Процент на отговорите от потенциални клиенти | Antwortquote der Leads |
| Prospect Response Rate | Процент на отговорите от проспекти | Antwortquote der Interessenten |
| Prospects | Проспекти | Interessenten |
| Leads | Потенциални клиенти | Leads |
| Customers | Клиенти | Kunden |
| Months | Месеци | Monate |
| Month #3 | Месец №3 | Monat 3 |
| 20 people | 20 души | 20 Personen |
| People needed by month (read by screen readers) | Необходими хора по месеци | Benötigte Personen nach Monat |
| Enter a valid date | Въведете валидна дата | Geben Sie ein gültiges Datum ein |
| The end date must be after the start date | Крайната дата трябва да е след началната | Das Enddatum muss nach dem Startdatum liegen |
| The campaign can last up to 120 months | Кампанията може да продължи до 120 месеца | Die Kampagne kann höchstens 120 Monate dauern |
| These values give too many people to show | Тези стойности дават твърде много хора за показване | Diese Werte ergeben zu viele Personen für die Anzeige |
| Enter 0 or more | Въведете 0 или повече | Geben Sie 0 oder mehr ein |
| Enter a number greater than 0 | Въведете число, по-голямо от 0 | Geben Sie eine Zahl größer als 0 ein |

Language names stay in their own language in the menu: English, Български, Deutsch.

Numbers use the separators of the chosen language, such as 12.5% in English and 12,5% in Bulgarian and German. The percent sign follows the number without a space in every language, as in the picture.

## Accessibility

- Every input has a visible label, and error messages are linked to their field.
- Everything works with a keyboard and shows a visible focus outline.
- The page's `lang` attribute follows the chosen language.
