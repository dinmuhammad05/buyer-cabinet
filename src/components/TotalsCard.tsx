import { formatRub } from '../domain/money';
import type { OrderTotals } from '../domain/totals';

export function TotalsCard({ totals, hidePricing }: { totals: OrderTotals; hidePricing: boolean }) {
  if (hidePricing) {
    return (
      <section className="card totals" aria-labelledby="totals-title">
        <h2 id="totals-title" className="card__title">Сумма заказа</h2>
        <p className="totals__placeholder">Появится после подбора товаров</p>
      </section>
    );
  }

  return (
    <section className="card totals" aria-labelledby="totals-title">
      <h2 id="totals-title" className="card__title">
        {totals.isFinal ? 'Итого' : 'Итого по подобранным'}
      </h2>
      <p className="totals__amount">{formatRub(totals.pricedTotalKopecks)}</p>
      <p className="totals__basis">
        {totals.matchedCount} из {totals.totalCount} позиций · НДС отдельно не начисляется
      </p>
      {!totals.isFinal && (
        <p className="totals__note" role="note">
          <strong>Сумма предварительная.</strong> {totals.pendingCount === 1 ? '1 позиция ещё не оценена' : `${totals.pendingCount} позиции ещё не оценены`} и
          в итог не входит. После подбора итог увеличится — мы пришлём отдельное предложение.
        </p>
      )}
    </section>
  );
}
