/**
 * Две независимые оси статуса:
 *  1) этап обработки заявки (что делает компания);
 *  2) статус оплаты (что с деньгами покупателя).
 * Смешивать их нельзя: заявка может быть «в подборе», а счёт на часть
 * позиций — уже выставлен и даже оплачен.
 */

export type ProcessStageId =
  | 'received'
  | 'matching'
  | 'offer'
  | 'packing'
  | 'shipped'
  | 'completed';

export interface ProcessStage {
  id: ProcessStageId;
  title: string;
  /** Что происходит на этом этапе — простыми словами. */
  description: string;
}

export const PROCESS_STAGES: readonly ProcessStage[] = [
  { id: 'received', title: 'Заявка получена', description: 'Мы приняли ваш список и передали его менеджеру.' },
  { id: 'matching', title: 'Подбор товаров', description: 'Ищем подходящие товары у поставщиков, сверяем характеристики и цены.' },
  { id: 'offer', title: 'Предложение и счёт', description: 'Цены и сроки согласованы, счёт сформирован.' },
  { id: 'packing', title: 'Комплектация', description: 'Оплата получена, собираем заказ на складе.' },
  { id: 'shipped', title: 'Отгружено', description: 'Заказ передан в доставку.' },
  { id: 'completed', title: 'Выполнено', description: 'Заказ получен. Закрывающие документы доступны ниже.' },
];

export type PaymentStatusId = 'not_invoiced' | 'unpaid' | 'checking' | 'paid';

export type Tone = 'neutral' | 'info' | 'warning' | 'success';

export interface PaymentStatus {
  id: PaymentStatusId;
  title: string;
  hint: string;
  tone: Tone;
}

export const PAYMENT_STATUSES: Record<PaymentStatusId, PaymentStatus> = {
  not_invoiced: { id: 'not_invoiced', title: 'Счёт ещё не выставлен', hint: 'Оплачивать пока ничего не нужно.', tone: 'neutral' },
  unpaid: { id: 'unpaid', title: 'Не оплачен', hint: 'Счёт выставлен и ожидает оплаты.', tone: 'warning' },
  checking: { id: 'checking', title: 'Оплата проверяется', hint: 'Платёж обычно поступает в течение 1 рабочего дня.', tone: 'info' },
  paid: { id: 'paid', title: 'Оплачен', hint: 'Спасибо! Оплата получена.', tone: 'success' },
};

export interface NextStep {
  /** true — от покупателя ждут действия; false — просто информируем. */
  actionRequired: boolean;
  title: string;
  text: string;
}

/** Демо-состояние: комбинация этапа, оплаты и того, что видно покупателю. */
export interface Scenario {
  id: string;
  label: string;
  stage: ProcessStageId;
  payment: PaymentStatusId;
  /** Цены и подобранные товары ещё не показываются (заявка только пришла). */
  hidePricing: boolean;
  invoiceAvailable: boolean;
  /** Позиция, по которой менеджеру нужно уточнение покупателя. */
  clarifyItemId?: number;
  next: NextStep;
}

export const SCENARIOS: readonly Scenario[] = [
  {
    id: 'received',
    label: 'Заявка получена',
    stage: 'received',
    payment: 'not_invoiced',
    hidePricing: true,
    invoiceAvailable: false,
    next: { actionRequired: false, title: 'Ничего делать не нужно', text: 'Менеджер начнёт подбор в течение рабочего дня. Мы сообщим, когда предложение будет готово.' },
  },
  {
    id: 'matching',
    label: 'Идёт подбор',
    stage: 'matching',
    payment: 'not_invoiced',
    hidePricing: false,
    invoiceAvailable: false,
    next: { actionRequired: false, title: 'Ничего делать не нужно', text: 'Подбор почти завершён. Счёт сформируем, как только менеджер проверит предложение.' },
  },
  {
    id: 'clarification',
    label: 'Нужно уточнение',
    stage: 'matching',
    payment: 'not_invoiced',
    hidePricing: false,
    invoiceAvailable: false,
    clarifyItemId: 10,
    next: { actionRequired: true, title: 'Уточните позицию №10', text: 'У поставщиков нет точного совпадения для «Тройник DN160/110 45°». Подтвердите, подойдёт ли аналог, или пришлите артикул — без этого подбор позиции остановлен.' },
  },
  {
    id: 'offer',
    label: 'Счёт выставлен',
    stage: 'offer',
    payment: 'unpaid',
    hidePricing: false,
    invoiceAvailable: true,
    next: { actionRequired: true, title: 'Проверьте предложение и оплатите счёт', text: 'Счёт включает 9 подобранных позиций. Позицию №10 продолжаем подбирать — по ней пришлём отдельное предложение, оплачивать её сейчас не нужно.' },
  },
  {
    id: 'payment-check',
    label: 'Оплата проверяется',
    stage: 'offer',
    payment: 'checking',
    hidePricing: false,
    invoiceAvailable: true,
    next: { actionRequired: false, title: 'Ждём поступления оплаты', text: 'Как только деньги поступят, передадим заказ на комплектацию. Сообщим на buyer@example.com.' },
  },
  {
    id: 'packing',
    label: 'Комплектация',
    stage: 'packing',
    payment: 'paid',
    hidePricing: false,
    invoiceAvailable: true,
    next: { actionRequired: false, title: 'Собираем заказ', text: 'Сроки отгрузки по каждой позиции указаны в таблице. Позиции с разными сроками могут приехать отдельно.' },
  },
  {
    id: 'shipped',
    label: 'Отгружено',
    stage: 'shipped',
    payment: 'paid',
    hidePricing: false,
    invoiceAvailable: true,
    next: { actionRequired: true, title: 'Примите заказ', text: 'Проверьте количество при получении. Если что-то не так — сообщите менеджеру в течение 3 рабочих дней.' },
  },
  {
    id: 'completed',
    label: 'Выполнено',
    stage: 'completed',
    payment: 'paid',
    hidePricing: false,
    invoiceAvailable: true,
    next: { actionRequired: false, title: 'Заказ выполнен', text: 'Спасибо! Позиция №10 по-прежнему в подборе — по ней будет отдельное предложение.' },
  },
];

/** Сценарий по умолчанию соответствует учебным данным: 9/10 подобрано, счёт не оплачен. */
export const DEFAULT_SCENARIO_ID = 'offer';

export function findScenario(id: string | null): Scenario {
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS.find((s) => s.id === DEFAULT_SCENARIO_ID)!;
}

export type StepState = 'done' | 'current' | 'upcoming';

export function stageState(stage: ProcessStageId, current: ProcessStageId): StepState {
  const index = PROCESS_STAGES.findIndex((s) => s.id === stage);
  const currentIndex = PROCESS_STAGES.findIndex((s) => s.id === current);
  // Oxirgi bosqich — yakuniy holat: u «jarayonda» emas, balki bajarilgan
  const isFinalStage = currentIndex === PROCESS_STAGES.length - 1;
  if (index < currentIndex || (isFinalStage && index === currentIndex)) return 'done';
  if (index === currentIndex) return 'current';
  return 'upcoming';
}
