export const M = {
  round: (value: number): number => {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  },

  sum: (...values: number[]): number => {
    const total = values.reduce((acc, curr) => acc + curr, 0);
    return M.round(total);
  },

  sub: (a: number, b: number): number => {
    return M.round(a - b);
  },

  mul: (a: number, b: number): number => {
    return M.round(a * b);
  },

  div: (a: number, b: number): number => {
    if (b === 0) return 0;
    return M.round(a / b);
  },

  percent: (value: number, pct: number): number => {
    return M.round((value * pct) / 100);
  },

  sumArray: (values: number[]): number => {
    return M.sum(...values);
  },

  format: (value: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  },
};
