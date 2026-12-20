import { useMemo } from 'react';
import orderData from './data/order.json';
import { calculateTotals, findDataIssues } from './domain/totals';
import type { Order } from './domain/types';
import { useScenario } from './hooks/useScenario';
import { DemoBar } from './components/DemoBar';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { OrderHeader } from './components/OrderHeader';
import { NextStepCard } from './components/NextStepCard';
import { StatusTimeline } from './components/StatusTimeline';
import { PositionsList } from './components/PositionsList';
import { TotalsCard } from './components/TotalsCard';
import { InvoiceCard } from './components/InvoiceCard';
import { PayerCard } from './components/PayerCard';

const order = orderData as Order;

// Ma'lumotdagi nomuvofiqlik UI'ni buzmasin, lekin dasturchiga ko'rinsin
const dataIssues = findDataIssues(order);
if (dataIssues.length > 0) console.error('Order data mismatch:', dataIssues);

export function App() {
  const [scenario, selectScenario] = useScenario();
  const totals = useMemo(() => calculateTotals(order.items), []);

  return (
    <div className="shell">
      <Sidebar />
      <main className="page">
        <Topbar userName={order.payer.name} />
        <DemoBar current={scenario} onSelect={selectScenario} />
        <OrderHeader orderNumber={order.number} payerName={order.payer.name} scenario={scenario} />

        <div className="layout">
          <div className="layout__main">
            <NextStepCard step={scenario.next} />
            <StatusTimeline scenario={scenario} />
            <PositionsList
              items={order.items}
              hidePricing={scenario.hidePricing}
              clarifyItemId={scenario.clarifyItemId}
              matchedCount={totals.matchedCount}
            />
            <PayerCard payer={order.payer} />
          </div>

          <aside className="layout__side" aria-label="Сумма и документы">
            <TotalsCard totals={totals} hidePricing={scenario.hidePricing} />
            <InvoiceCard
              invoice={order.invoice}
              available={scenario.invoiceAvailable}
              amountKopecks={totals.pricedTotalKopecks}
              matchedCount={totals.matchedCount}
            />
          </aside>
        </div>

        <footer className="footer">Учебный прототип. Все реквизиты и документы вымышлены.</footer>
      </main>
    </div>
  );
}
