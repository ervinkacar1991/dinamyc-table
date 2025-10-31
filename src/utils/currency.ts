export const formatCurrency = (value: number | string): string => {
  const num = typeof value === "number" ? value : Number(value ?? 0);
  if (isNaN(num)) return String(value);

  const absNum = Math.abs(num);

  if (absNum >= 1000) {
    const thousands = absNum / 1000;
    const formatted = thousands.toFixed(1);
    const trimmed = formatted.endsWith(".0")
      ? formatted.slice(0, -2)
      : formatted;
    return `$${trimmed}K`;
  }

  return `$${absNum.toFixed(1)}`;
};
