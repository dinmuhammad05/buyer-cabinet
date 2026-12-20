/** Учебные данные заявки (формат order.json). Суммы — в копейках. */
export type ItemStatus = 'matched' | 'pending';

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface Payer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  note?: string;
}

export interface Invoice {
  number: string;
  filename: string;
  note?: string;
}

export interface Order {
  number: string;
  paymentStatus: string;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: Payer;
  invoice: Invoice;
  items: OrderItem[];
}

/** Подобранная позиция: цена и товар поставщика гарантированно есть. */
export type MatchedItem = OrderItem & {
  status: 'matched';
  supplierName: string;
  unitPriceKopecks: number;
  lineTotalKopecks: number;
};

export const isMatched = (item: OrderItem): item is MatchedItem =>
  item.status === 'matched' &&
  item.supplierName !== null &&
  item.unitPriceKopecks !== null &&
  item.lineTotalKopecks !== null;
