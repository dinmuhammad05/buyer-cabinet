import { formatRub } from '../domain/money';
import { isMatched, type OrderItem } from '../domain/types';

interface Props {
  item: OrderItem;
  hidePricing: boolean;
  needsClarification: boolean;
}

export function PositionRow({ item, hidePricing, needsClarification }: Props) {
  const matched = isMatched(item) && !hidePricing;
  const waitingText = needsClarification
    ? 'Нужно ваше уточнение — подбор приостановлен'
    : hidePricing
      ? 'Ещё не обработана'
      : 'Ожидает подбора — цена и срок появятся позже';

  return (
    <li
      id={`position-${item.id}`}
      className={`position${matched ? '' : ' position--pending'}${needsClarification ? ' position--attention' : ''}`}
    >
      <span className="position__num" aria-label={`Позиция ${item.id}`}>{item.id}</span>

      <div className="position__names">
        <p className="position__client">
          <span className="position__tag">Ваш запрос</span> {item.clientName}
        </p>
        {matched ? (
          <p className="position__supplier">
            {item.supplierName}
            {item.supplierSku && <span className="position__sku"> · {item.supplierSku}</span>}
          </p>
        ) : (
          <p className="position__waiting">{waitingText}</p>
        )}
      </div>

      <dl className="position__figures">
        <div className="position__fig">
          <dt>Кол-во</dt>
          <dd>{item.quantity} {item.unit}</dd>
        </div>
        <div className="position__fig">
          <dt>Цена</dt>
          <dd>{matched ? formatRub(item.unitPriceKopecks) : <span className="muted">—</span>}</dd>
        </div>
        <div className="position__fig position__fig--sum">
          <dt>Сумма</dt>
          <dd>{matched ? formatRub(item.lineTotalKopecks) : <span className="muted">не в счёте</span>}</dd>
        </div>
        <div className="position__fig position__fig--eta">
          <dt>Отгрузка</dt>
          <dd>{matched && item.shippingEta ? item.shippingEta : <span className="muted">после подбора</span>}</dd>
        </div>
      </dl>
    </li>
  );
}
