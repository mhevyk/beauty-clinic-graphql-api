const UNIT_CONVERSIONS = {
  ms: 1,
  s: 1000,
  m: 1000 * 60,
  h: 1000 * 60 * 60,
  d: 1000 * 60 * 60 * 24,
};

type Unit = keyof typeof UNIT_CONVERSIONS;

export function parseTimeSpanToMilliseconds(timeSpan: string) {
  const pattern = /(\d+)\s?([dhms]+)?/i;
  const matches = timeSpan.match(pattern);

  if (!matches) {
    return;
  }

  const unit = (matches[2] ?? "ms").toLowerCase() as Unit;

  if (!UNIT_CONVERSIONS[unit] || !matches[1]) {
    return;
  }

  const numericValue = parseInt(matches[1]);
  return numericValue * UNIT_CONVERSIONS[unit];
}
