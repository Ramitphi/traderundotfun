export const sanitizeMarketValue = (val: number | null): number | null => {
  if (val === null) return null;

  if (!Number.isFinite(val)) return null;

  if (Math.abs(val) >= 10 ** 35) {
    console.warn("Market value exceeds database limit:", val);
    return null;
  }

  return val;
};
