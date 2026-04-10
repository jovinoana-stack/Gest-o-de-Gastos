import { FormEvent, useState } from 'react';
import { brl } from '@/components/Currency';
import { useStore } from '@/app/store';

export function BuilderPage() {
  const { state, dispatch } = useStore();
  const [selected, setSelected] = useState<string>('');
  const [value, setValue] = useState(0);

  const totalPaidByUs = state.launches.filter((l) => l.reimburseBuilder).reduce((a, b) => a + b.totalValue, 0);
  const totalReceivable = state.reimbursements.reduce((a, b) => a + b.totalReceivable, 0);
  const totalReceived = state.reimbursements.reduce((a, b) => a + b.totalReceived, 0);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selected || value <= 0) return;
    dispatch({ type: 'ADD_REIMBURSEMENT_RECEIPT', payload: { reimbursementId: selected, value, date: new Date().toISOString().slice(0, 10) } });
    setValue(0);
  };

  return (
    <section>
      <h2>Construtor / Reembolsos</h2>
      <div className="grid-kpi">
        <article className="card"><span>Total pago por nós</span><strong>{brl(totalPaidByUs)}</strong></article>
        <article className="card"><span>Total a receber</span><strong>{brl(totalReceivable)}</strong></article>
        <article className="card"><span>Total recebido</span><strong>{brl(totalReceived)}</strong></article>
        <article className="card"><span>Saldo em aberto</span><strong>{brl(totalReceivable - totalReceived)}</strong></article>
      </div>

      <form className="card" onSubmit={onSubmit}>
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="">Selecione o reembolso</option>
          {state.reimbursements.map((r) => <option key={r.id} value={r.id}>{r.launchId} - {brl(r.totalReceivable)}</option>)}
        </select>
        <input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} placeholder="Valor recebido" />
        <button type="submit">Registrar recebimento parcial</button>
      </form>

      <div className="list">
        {state.reimbursements.map((r) => (
          <article className="card" key={r.id}>
            <strong>Status: {r.status}</strong>
            <p>Total: {brl(r.totalReceivable)} • Recebido: {brl(r.totalReceived)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
