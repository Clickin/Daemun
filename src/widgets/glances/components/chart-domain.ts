/** Resolve optional widget bounds against the observed D3 domain. */
export function chartDomain(auto: [number, number], chartMin?: unknown, chartMax?: unknown): [number, number] {
  const min = parseFloat(String(chartMin));
  const max = parseFloat(String(chartMax));
  if (!Number.isFinite(min) && !Number.isFinite(max)) return auto;
  const lower = Number.isFinite(min) ? min : 0;
  if (Number.isFinite(max)) return lower < max ? [lower, max] : auto;
  return [lower, Math.max(auto[1], lower + 1)];
}
