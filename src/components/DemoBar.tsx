import { SCENARIOS, type Scenario } from '../domain/statuses';

interface Props {
  current: Scenario;
  onSelect: (id: string) => void;
}

/**
 * Переключатель демо-состояний. В реальном кабинете его нет.
 * Desktop'da — pill tugmalar, telefonda — ixcham select (CSS orqali almashadi).
 */
export function DemoBar({ current, onSelect }: Props) {
  return (
    <section className="demo" aria-label="Демо-режим">
      <p className="demo__label">Демо · состояние заявки</p>
      <div className="demo__options" role="radiogroup" aria-label="Состояние заявки">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={s.id === current.id}
            className={`pill${s.id === current.id ? ' pill--active' : ''}`}
            onClick={() => onSelect(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <label className="demo__select">
        <span className="demo__select-label">Демо</span>
        <select value={current.id} onChange={(e) => onSelect(e.target.value)} aria-label="Состояние заявки (демо)">
          {SCENARIOS.map((s, i) => (
            <option key={s.id} value={s.id}>{i + 1}. {s.label}</option>
          ))}
        </select>
      </label>
    </section>
  );
}
