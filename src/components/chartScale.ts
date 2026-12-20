/** Round axis steps (1, 2, 5, 10, 20, ...) from 0 up to `max`. Steps are whole people. */
export function axisTicks(max: number, targetCount: number): number[] {
  if (!(max > 0)) return [0];

  const roughStep = max / Math.max(1, targetCount);
  const power = 10 ** Math.floor(Math.log10(roughStep));
  const ratio = roughStep / power;
  const multiple = ratio >= 7 ? 10 : ratio >= 3.5 ? 5 : ratio >= 1.5 ? 2 : 1;
  const step = Math.max(1, multiple * power);

  return Array.from({ length: Math.floor(max / step) + 1 }, (_, index) => index * step);
}

/** As many ticks as fit, up to about six, without their labels overlapping. */
export function fittingTicks(max: number, plotWidth: number, labelWidth: number): number[] {
  for (let targetCount = 6; targetCount > 0; targetCount--) {
    const ticks = axisTicks(max, targetCount);
    const spacing = ((ticks[1] ?? Infinity) / max) * plotWidth;
    if (spacing >= labelWidth) return ticks;
  }
  return [0];
}

/** How many months apart the month labels must be, so that they do not overlap. */
export function monthLabelStep(rowHeight: number, labelHeight: number): number {
  return [1, 2, 5, 10, 20].find((step) => step * rowHeight >= labelHeight) ?? 50;
}
