import { isMatched, type OrderItem } from '../domain/types';
import { PositionRow } from './PositionRow';

interface Props {
  items: OrderItem[];
  hidePricing: boolean;
  clarifyItemId?: number;
  matchedCount: number;
}

export function PositionsList({ items, hidePricing, clarifyItemId, matchedCount }: Props) {
  const pending = hidePricing ? [] : items.filter((item) => !isMatched(item));

  return (
    <section className="card card--flush" aria-labelledby="positions-title">
      <div className="card__head">
        <h2 id="positions-title" className="card__title">Товары</h2>
        <p className="card__meta">
          {hidePricing ? `${items.length} позиций в заявке` : `Подобрано ${matchedCount} из ${items.length}`}
        </p>
      </div>

      {pending.length > 0 && (
        <p className="positions__notice">
          {pending.map((item) => (
            <a key={item.id} href={`#position-${item.id}`}>Позиция №{item.id} «{item.clientName}»</a>
          ))}{' '}
          ещё в подборе и в счёт не входит.
        </p>
      )}

      <div className="positions__columns" aria-hidden="true">
        <span>№</span><span>Ваш запрос → что предлагаем</span><span>Кол-во</span><span>Цена</span><span>Сумма</span><span>Отгрузка</span>
      </div>
      <ol className="positions">
        {items.map((item) => (
          <PositionRow key={item.id} item={item} hidePricing={hidePricing} needsClarification={item.id === clarifyItemId} />
        ))}
      </ol>
    </section>
  );
}
