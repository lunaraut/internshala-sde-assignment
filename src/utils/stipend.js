/**
 * Format a stipend for display. Prefers the provided display string,
 * else builds one from numeric salary values.
 */
export function formatStipend({ display, min, max }) {
  if (display) return display;
  if (!min && !max) return 'Unpaid';
  if (max && max !== min) {
    return `\u20B9 ${min.toLocaleString('en-IN')} - ${max.toLocaleString('en-IN')} /month`;
  }
  return `\u20B9 ${min.toLocaleString('en-IN')} /month`;
}
