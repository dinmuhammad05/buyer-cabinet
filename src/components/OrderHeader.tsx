import { PAYMENT_STATUSES, PROCESS_STAGES, type Scenario } from '../domain/statuses';
import { Badge } from './Badge';

interface Props {
  orderNumber: string;
  payerName: string;
  scenario: Scenario;
}

export function OrderHeader({ orderNumber, payerName, scenario }: Props) {
  const stageIndex = PROCESS_STAGES.findIndex((s) => s.id === scenario.stage);
  const stage = PROCESS_STAGES[stageIndex];
  const payment = PAYMENT_STATUSES[scenario.payment];

  return (
    <header className="order-header">
      <p className="order-header__eyebrow">{payerName}</p>
      <h1 className="order-header__title">Заявка №{orderNumber}</h1>
      <dl className="order-header__statuses">
        <div className="status-tile">
          <dt>Обработка · этап {stageIndex + 1} из {PROCESS_STAGES.length}</dt>
          <dd><Badge tone={scenario.stage === 'completed' ? 'success' : 'info'}>{stage.title}</Badge></dd>
        </div>
        <div className="status-tile">
          <dt>Оплата</dt>
          <dd><Badge tone={payment.tone}>{payment.title}</Badge></dd>
        </div>
      </dl>
    </header>
  );
}
