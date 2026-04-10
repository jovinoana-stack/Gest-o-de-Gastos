import { brl } from '@/components/Currency';
import { useStore } from '@/app/store';

export function FinancingPage() {
  const { state } = useStore();
  const f = state.financing;
  const totalCaixa = f.financedValue + f.entryValue + f.subsidyValue;
  const remaining = totalCaixa - f.builderSpent;

  return (
    <section>
      <h2>Financiamento e Crédito Habitacional</h2>
      <div className="grid-kpi">
        <article className="card"><span>Valor Financiado</span><strong>{brl(f.financedValue)}</strong></article>
        <article className="card"><span>Entrada</span><strong>{brl(f.entryValue)}</strong></article>
        <article className="card"><span>Subsídio</span><strong>{brl(f.subsidyValue)}</strong></article>
        <article className="card"><span>Total Caixa</span><strong>{brl(totalCaixa)}</strong></article>
        <article className="card"><span>Gasto do Construtor</span><strong>{brl(f.builderSpent)}</strong></article>
        <article className="card"><span>Saldo Disponível Caixa</span><strong>{brl(remaining)}</strong></article>
      </div>
    </section>
  );
}
