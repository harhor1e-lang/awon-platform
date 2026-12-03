export function calculateTextStats(value) {
  const text = String(value ?? "");
  const trimmed = text.trim();
  return {
    words: trimmed ? trimmed.split(/\s+/u).length : 0,
    characters: text.length,
    lines: text.length ? text.split(/\r\n|\r|\n/).length : 1
  };
}

export function calculatePercent(partValue, totalValue) {
  const part = Number(partValue);
  const total = Number(totalValue);
  if (!Number.isFinite(part) || !Number.isFinite(total) || total === 0) return null;
  return Number(((part / total) * 100).toFixed(2));
}

export function calculateBudget(incomeValue, fixedValue, variableValue, savingsValue) {
  const [income, fixed, variable, savings] = [incomeValue, fixedValue, variableValue, savingsValue].map(Number);
  if (![income, fixed, variable, savings].every(Number.isFinite)) return null;
  if ([income, fixed, variable, savings].some(value => value < 0)) return null;
  return {
    income,
    fixed,
    variable,
    savings,
    remaining: Number((income - fixed - variable - savings).toFixed(2))
  };
}
