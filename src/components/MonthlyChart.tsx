import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { MonthResult } from '../domain/calculator';
import { formatNumber, formatPeople } from '../i18n/format';
import { MESSAGES, type Language } from '../i18n/messages';
import { fittingTicks, monthLabelStep } from './chartScale';

const HEIGHT = 416;
const MARGIN = { top: 22, right: 17, bottom: 42 };
const PLOT_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom;
const PLOT_BOTTOM = MARGIN.top + PLOT_HEIGHT;

/** Drawn from back to front. `size` is the bar's share of the row height. */
const BARS = [
  { kind: 'prospects', size: 0.9 },
  { kind: 'leads', size: 0.8 },
  { kind: 'customers', size: 0.67 },
] as const;

interface MonthlyChartProps {
  /** Empty while the inputs are invalid. */
  months: MonthResult[];
  language: Language;
}

export function MonthlyChart({ months, language }: MonthlyChartProps) {
  const text = MESSAGES[language];
  const container = useRef<HTMLDivElement>(null);
  const rows = useRef<(SVGGElement | null)[]>([]);
  const width = useWidth(container, 541);
  const [focused, setFocused] = useState<number | null>(null);
  // The row with the tooltip: whichever was pointed at or focused last.
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Leaves room for two- and three-digit month numbers next to the axis title.
  const left = 20 + 7 * String(months.length).length;
  const plotWidth = Math.max(0, width - left - MARGIN.right);
  const max = months.at(-1)?.prospects ?? 0;
  const x = (people: number) => left + (max > 0 ? (people / max) * plotWidth : 0);

  const longestLabel = text.people(formatNumber(Math.round(max), language)).length;
  const ticks = fittingTicks(max, plotWidth, longestLabel * 5.6 + 8);

  const rowHeight = PLOT_HEIGHT / Math.max(1, months.length);
  const rowCenter = (index: number) => MARGIN.top + rowHeight * (index + 0.5);
  const labelStep = monthLabelStep(rowHeight, 14);

  const active = activeIndex === null ? undefined : months[activeIndex];
  // Only one row is a tab stop. The arrow keys move between rows.
  const tabStop = focused !== null && focused < months.length ? focused : 0;

  function describe(month: MonthResult): string[] {
    return [
      text.monthNumber(month.month),
      ...BARS.map(({ kind }) => `${text[kind]}: ${formatPeople(month[kind], language)}`),
    ];
  }

  function handleKeyDown(event: KeyboardEvent, index: number) {
    const targets: Record<string, number> = {
      ArrowDown: Math.min(index + 1, months.length - 1),
      ArrowUp: Math.max(index - 1, 0),
      Home: 0,
      End: months.length - 1,
    };
    const target = targets[event.key];
    if (target !== undefined) {
      event.preventDefault();
      rows.current[target]?.focus();
    } else if (event.key === 'Escape') {
      rows.current[index]?.blur();
    }
  }

  return (
    <div className="chart" ref={container}>
      <svg width={width} height={HEIGHT} role="group" aria-label={text.chartLabel}>
        <g aria-hidden="true">
          {ticks.map((tick) => (
            <g key={tick} transform={`translate(${x(tick)} 0)`}>
              <line className="chart__grid" y1={MARGIN.top - 4} y2={PLOT_BOTTOM + 4} />
              <line className="chart__tick" y1={PLOT_BOTTOM + 4} y2={PLOT_BOTTOM + 9} />
              <text y={PLOT_BOTTOM + 20} textAnchor="middle">
                {text.people(formatNumber(tick, language))}
              </text>
            </g>
          ))}
          {months.map(({ month }, index) =>
            month % labelStep === 0 ? (
              <g key={month} transform={`translate(${left} ${rowCenter(index)})`}>
                <line className="chart__grid" x2={plotWidth} />
                <line className="chart__tick" x1={-5} />
                <text x={-8} dy="0.35em" textAnchor="end">
                  {month}
                </text>
              </g>
            ) : null,
          )}
          <text
            transform={`translate(10 ${MARGIN.top + PLOT_HEIGHT / 2}) rotate(-90)`}
            textAnchor="middle"
          >
            {text.months}
          </text>
        </g>

        {months.map((month, index) => (
          <g
            key={month.month}
            ref={(element) => {
              rows.current[index] = element;
            }}
            className="chart__row"
            role="img"
            aria-label={describe(month).join(', ')}
            tabIndex={index === tabStop ? 0 : -1}
            onPointerEnter={() => setActiveIndex(index)}
            onPointerLeave={() => setActiveIndex(focused)}
            onFocus={() => {
              setFocused(index);
              setActiveIndex(index);
            }}
            onBlur={() => {
              setFocused(null);
              setActiveIndex(null);
            }}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <rect
              className="chart__hit-area"
              x={left}
              y={rowCenter(index) - rowHeight / 2}
              width={plotWidth}
              height={rowHeight}
            />
            {BARS.map(({ kind, size }) => (
              <rect
                key={kind}
                className={`chart__bar chart__bar--${kind}`}
                x={left}
                y={rowCenter(index) - (rowHeight * size) / 2}
                width={x(month[kind]) - left}
                height={rowHeight * size}
              />
            ))}
          </g>
        ))}
      </svg>

      {active && activeIndex !== null && (
        <Tooltip
          lines={describe(active)}
          x={x(active.prospects / 2)}
          y={rowCenter(activeIndex)}
          containerWidth={width}
        />
      )}
    </div>
  );
}

interface TooltipProps {
  lines: string[];
  /** The point it refers to: the middle of the prospects bar. */
  x: number;
  y: number;
  containerWidth: number;
}

function Tooltip({ lines, x, y, containerWidth }: TooltipProps) {
  const element = useRef<HTMLDivElement>(null);

  // Placed after measuring, so that long text stays inside the chart.
  useLayoutEffect(() => {
    const tooltip = element.current;
    if (!tooltip) return;
    const wanted = x + 6;
    const left = Math.max(0, Math.min(wanted, containerWidth - tooltip.offsetWidth));
    tooltip.style.left = `${left}px`;
    tooltip.classList.toggle('tooltip--shifted', left !== wanted);
  });

  return (
    <div className="tooltip" ref={element} style={{ top: y }} aria-hidden="true">
      {lines.map((line) => (
        <div key={line}>{line}</div>
      ))}
    </div>
  );
}

/** The element's current width, so that the chart fills it without stretching its text. */
function useWidth(element: React.RefObject<HTMLElement | null>, initial: number): number {
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    if (!element.current || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [element]);
  return width;
}
