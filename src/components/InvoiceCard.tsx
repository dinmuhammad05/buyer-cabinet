import { formatRub } from '../domain/money';
import type { Invoice } from '../domain/types';
import { Icon } from './Icon';

interface Props {
  invoice: Invoice;
  available: boolean;
  amountKopecks: number;
  matchedCount: number;
}

const invoiceUrl = (filename: string) => `${import.meta.env.BASE_URL}${filename}`;

export function InvoiceCard({ invoice, available, amountKopecks, matchedCount }: Props) {
  return (
    <section className="card invoice" aria-labelledby="invoice-title">
      <h2 id="invoice-title" className="card__title">Счёт</h2>
      {available ? (
        <>
          <p className="invoice__meta">
            № {invoice.number} · {formatRub(amountKopecks)} · {matchedCount} позиций
          </p>
          <a className="button button--primary" href={invoiceUrl(invoice.filename)} download={`schet-${invoice.number}.pdf`}>
            <Icon name="download" size={16} /> Скачать счёт (PDF)
          </a>
          <a className="button button--ghost" href={invoiceUrl(invoice.filename)} target="_blank" rel="noopener noreferrer">
            <Icon name="external" size={16} /> Открыть в браузере
          </a>
          <p className="invoice__note">Учебный документ — не для реальной оплаты.</p>
        </>
      ) : (
        <p className="invoice__unavailable">Счёт появится здесь, когда менеджер проверит подобранные товары.</p>
      )}
    </section>
  );
}
