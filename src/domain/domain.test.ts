import { describe, expect, it } from 'vitest';
import orderData from '../data/order.json';
import { formatRub } from './money';
import { calculateTotals, findDataIssues } from './totals';
import { findScenario, SCENARIOS, stageState, DEFAULT_SCENARIO_ID } from './statuses';
import type { Order } from './types';

const order = orderData as Order;
const normalize = (s: string) => s.replace(/\s/g, ' ');

describe('formatRub', () => {
  it('kopeykani rublga formatlaydi', () => {
    expect(normalize(formatRub(13178600))).toBe('131 786 ₽');
    expect(normalize(formatRub(203850))).toBe('2 038,5 ₽');
  });
  it('butun bo‘lmagan qiymatni rad etadi', () => {
    expect(() => formatRub(1.5)).toThrow();
  });
});

describe('o‘quv zayavkasi', () => {
  it('jami 131 786 ₽, 9 ta tanlangan, 1 ta kutilmoqda', () => {
    const totals = calculateTotals(order.items);
    expect(totals.pricedTotalKopecks).toBe(13178600);
    expect(totals.matchedCount).toBe(9);
    expect(totals.pendingCount).toBe(1);
    expect(totals.isFinal).toBe(false);
  });
  it('qator summalari va jami mos keladi', () => {
    expect(findDataIssues(order)).toEqual([]);
  });
});

describe('statuslar', () => {
  it('noma’lum state default ssenariyga qaytadi', () => {
    expect(findScenario('nonsense').id).toBe(DEFAULT_SCENARIO_ID);
    expect(findScenario(null).id).toBe(DEFAULT_SCENARIO_ID);
  });
  it('ssenariy id lari takrorlanmaydi', () => {
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
  });
  it('bosqich holati to‘g‘ri hisoblanadi', () => {
    expect(stageState('received', 'offer')).toBe('done');
    expect(stageState('offer', 'offer')).toBe('current');
    expect(stageState('packing', 'offer')).toBe('upcoming');
    expect(stageState('completed', 'completed')).toBe('done');
  });
  it('to‘lov kerak bo‘lsa schyot mavjud', () => {
    for (const s of SCENARIOS) {
      if (s.payment !== 'not_invoiced') expect(s.invoiceAvailable).toBe(true);
    }
  });
});
