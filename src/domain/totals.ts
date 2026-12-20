import { isMatched, type Order, type OrderItem } from './types';

export interface OrderTotals {
  matchedCount: number;
  pendingCount: number;
  totalCount: number;
  /** Итог только по оценённым позициям. */
  pricedTotalKopecks: number;
  /** Итог окончательный, если не осталось позиций без цены. */
  isFinal: boolean;
}

export function calculateTotals(items: OrderItem[]): OrderTotals {
  const matched = items.filter(isMatched);
  return {
    matchedCount: matched.length,
    pendingCount: items.length - matched.length,
    totalCount: items.length,
    pricedTotalKopecks: matched.reduce((sum, item) => sum + item.lineTotalKopecks, 0),
    isFinal: matched.length === items.length,
  };
}

/**
 * Проверка целостности данных: сумма строки = цена × кол-во,
 * итог = сумме строк. Возвращает список расхождений (пустой — всё сходится).
 */
export function findDataIssues(order: Order): string[] {
  const issues: string[] = [];
  for (const item of order.items.filter(isMatched)) {
    const expected = item.unitPriceKopecks * item.quantity;
    if (expected !== item.lineTotalKopecks) {
      issues.push(`Позиция ${item.id}: ${item.lineTotalKopecks} ≠ ${expected}`);
    }
  }
  const { pricedTotalKopecks } = calculateTotals(order.items);
  if (pricedTotalKopecks !== order.totalKopecks) {
    issues.push(`Итог: ${order.totalKopecks} ≠ сумме строк ${pricedTotalKopecks}`);
  }
  return issues;
}
