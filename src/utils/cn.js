export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export const money = (n) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n);
