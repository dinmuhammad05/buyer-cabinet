import type { Payer } from '../domain/types';

export function PayerCard({ payer }: { payer: Payer }) {
  return (
    <section className="card" aria-labelledby="payer-title">
      <h2 id="payer-title" className="card__title">Плательщик</h2>
      <dl className="details">
        <div><dt>Организация</dt><dd>{payer.name}</dd></div>
        <div><dt>ИНН / КПП</dt><dd>{payer.inn} / {payer.kpp}</dd></div>
        <div><dt>Адрес</dt><dd>{payer.address}</dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${payer.email}`}>{payer.email}</a></dd></div>
      </dl>
      {payer.note && <p className="details__note">{payer.note}</p>}
    </section>
  );
}
