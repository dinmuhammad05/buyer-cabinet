const rubFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Копейки → «131 786 ₽». Целые суммы — без «,00». */
export function formatRub(kopecks: number): string {
  if (!Number.isInteger(kopecks)) {
    throw new TypeError(`Сумма в копейках должна быть целым числом: ${kopecks}`);
  }
  return rubFormatter.format(kopecks / 100);
}
