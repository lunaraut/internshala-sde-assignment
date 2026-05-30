/**
 * Parse Internshala duration strings like "3 Months", "1 Month", "1 Year".
 * Returns months as integer; falls back to 0 on unknown input.
 */
export function parseDurationMonths(raw) {
  if (!raw || typeof raw !== 'string') return 0;
  const match = raw.match(/(\d+)\s*(month|year)/i);
  if (!match) return 0;
  const n = parseInt(match[1], 10);
  return match[2].toLowerCase().startsWith('year') ? n * 12 : n;
}
