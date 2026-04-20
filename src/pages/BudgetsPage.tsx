import { brl } from '@/components/Currency';
import { useStore } from '@/app/store';

export function BudgetsPage() {
  const { state } = useStore();
  return (
    <section>
      <h2>Orçamentos</h2>
      <div className="list">
        {state.budgets.map((budget) => (
          <article key={budget.id} className="card">
            <strong>{budget.category}</strong>
            <p>Previsto: {brl(budget.planned)}</p>
            <p>Realizado: {brl(budget.realized)}</p>
            <p>Desvio: {brl(budget.realized - budget.planned)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
