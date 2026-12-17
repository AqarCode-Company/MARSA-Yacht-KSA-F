/** Formats a SAR amount for display on the dashboard. */
export function formatSar(value?: number | null): string {
  const amount = value!.toFixed(2);
  return `${amount} SAR`;
}
