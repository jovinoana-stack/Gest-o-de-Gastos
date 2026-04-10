import { KpiCard } from '@/components/KpiCard';
import { brl } from '@/components/Currency';
import { useStore } from '@/app/store';
import { computeDashboard } from '@/domain/rules';

export function DashboardPage() {
  const { state } = useStore();
  const d = computeDashboard(state);

  return (
    <section>
      <h2>Dashboard Executivo</h2>
      <div className="grid-kpi">
        <KpiCard title="Saldo Atual" value={brl(d.balance)} />
        <KpiCard title="Total Investido" value={brl(d.totalInvested)} />
        <KpiCard title="Total Pago" value={brl(d.totalPaid)} />
        <KpiCard title="Total Pendente" value={brl(d.totalPending)} />
        <KpiCard title="A Receber do Construtor" value={brl(d.totalReceivableBuilder)} />
        <KpiCard title="Já Recebido" value={brl(d.totalReceivedBuilder)} />
        <KpiCard title="Orçamento Previsto" value={brl(d.budgetPlanned)} />
        <KpiCard title="Orçamento Realizado" value={brl(d.budgetRealized)} />
      </div>
    </section>
  );
}
