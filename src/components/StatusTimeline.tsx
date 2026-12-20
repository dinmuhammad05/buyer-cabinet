import { PAYMENT_STATUSES, PROCESS_STAGES, stageState, type Scenario } from '../domain/statuses';
import { Icon } from './Icon';

const STATE_LABEL = { done: 'пройдено', current: 'сейчас', upcoming: 'впереди' } as const;

export function StatusTimeline({ scenario }: { scenario: Scenario }) {
  const payment = PAYMENT_STATUSES[scenario.payment];
  const current = PROCESS_STAGES.find((s) => s.id === scenario.stage)!;

  return (
    <section className="card" aria-labelledby="timeline-title">
      <div className="card__head">
        <h2 id="timeline-title" className="card__title">Ход обработки</h2>
        <span className={`badge badge--${payment.tone}`}>Оплата: {payment.title.toLowerCase()}</span>
      </div>
      <ol className="timeline">
        {PROCESS_STAGES.map((stage, index) => {
          const state = stageState(stage.id, scenario.stage);
          return (
            <li key={stage.id} className={`step step--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
              <span className="step__mark" aria-hidden="true">
                {state === 'done' && <Icon name="check" size={14} />}
                {state === 'current' && <Icon name="clock" size={14} />}
              </span>
              <span className="step__index">Этап {index + 1}</span>
              <span className="step__name">{stage.title}</span>
              <span className="visually-hidden"> — {STATE_LABEL[state]}</span>
            </li>
          );
        })}
      </ol>
      <p className="timeline__now"><strong>Сейчас:</strong> {current.description} {payment.hint}</p>
    </section>
  );
}
