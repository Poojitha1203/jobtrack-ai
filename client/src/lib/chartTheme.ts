
export const SERIES = {
  primary: '#6d28d9',
  secondary: '#e8590c',
} as const;

/** Ordinal light→dark violet for ordered stages (funnel). */
export const ORDINAL_VIOLET = ['#b197f5', '#8b5cf6', '#6d28d9', '#4c1d95'] as const;

export const CHART_INK = {
  grid: '#e1e0d9',
  axis: '#898781',
  baseline: '#c3c2b7',
  secondary: '#52514e',
} as const;

export const AXIS_TICK = { fill: CHART_INK.axis, fontSize: 12 } as const;
