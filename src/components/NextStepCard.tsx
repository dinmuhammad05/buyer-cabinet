import type { NextStep } from '../domain/statuses';
import { Icon } from './Icon';

export function NextStepCard({ step }: { step: NextStep }) {
  return (
    <section
      className={`card next-step${step.actionRequired ? ' next-step--action' : ''}`}
      aria-labelledby="next-step-title"
    >
      <span className="next-step__icon" aria-hidden="true"><Icon name={step.actionRequired ? 'bell' : 'clock'} size={22} /></span>
      <div>
      <p className="next-step__kicker">{step.actionRequired ? 'Требуется ваше действие' : 'Что сейчас происходит'}</p>
      <h2 id="next-step-title" className="next-step__title">{step.title}</h2>
      <p className="next-step__text">{step.text}</p>
      </div>
    </section>
  );
}
