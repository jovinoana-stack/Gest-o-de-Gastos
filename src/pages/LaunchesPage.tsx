import { FormEvent, useMemo, useState } from 'react';
import { brl } from '@/components/Currency';
import { useStore } from '@/app/store';
import { Launch } from '@/domain/types';
import { validateLaunchDraft } from '@/domain/validation';

export function LaunchesPage() {
  const { state, dispatch } = useStore();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [form, setForm] = useState<Partial<Launch>>({
    type: 'despesa',
    date: new Date().toISOString().slice(0, 10),
    paymentStatus: 'pendente',
    moneyOrigin: 'pessoal',
    reimburseBuilder: false
  });

  const total = useMemo(() => {
    if (form.type === 'compra') return (form.quantity ?? 1) * (form.unitValue ?? 0);
    return form.totalValue ?? 0;
  }, [form]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const payload: Launch = {
      id: crypto.randomUUID(),
      type: form.type ?? 'despesa',
      date: form.date ?? new Date().toISOString().slice(0, 10),
      description: form.description ?? '',
      category: form.category ?? '',
      responsible: form.responsible ?? state.admin.responsibles[0],
      observation: form.observation,
      supplier: form.supplier,
      quantity: form.quantity,
      unitValue: form.unitValue,
      totalValue: total,
      moneyOrigin: form.moneyOrigin ?? 'pessoal',
      dueDate: form.dueDate,
      paymentStatus: form.paymentStatus ?? 'pendente',
      installment: form.installment,
      reimburseBuilder: Boolean(form.reimburseBuilder),
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_LAUNCH', payload });
    dispatch({ type: 'UPDATE_FINANCING_BUILDER_SPENT' });
    setStep(1);
    setForm({ type: 'despesa', date: new Date().toISOString().slice(0, 10), paymentStatus: 'pendente', moneyOrigin: 'pessoal', reimburseBuilder: false });
  };

  const nextStep = () => {
    const next = Math.min(5, step + 1);
    const validation = validateLaunchDraft(form, step);
    setErrors(validation);
    if (validation.length > 0) return;
    setStep(next);
  };

  return (
    <section>
      <h2>Lançamentos (wizard por etapas)</h2>
      <form className="card" onSubmit={onSubmit}>
        {step === 1 && (
          <>
            <h3>Etapa 1 · Tipo</h3>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Launch['type'] })}>
              <option value="despesa">Despesa</option>
              <option value="compra">Compra</option>
              <option value="orcamento_convertido">Orçamento convertido</option>
            </select>
          </>
        )}

        {step === 2 && (
          <>
            <h3>Etapa 2 · Dados principais</h3>
            <input placeholder="Descrição" value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            <input placeholder="Categoria" value={form.category ?? ''} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
            <input placeholder="Responsável" value={form.responsible ?? ''} onChange={(e) => setForm({ ...form, responsible: e.target.value })} required />
            {form.type === 'compra' && <input placeholder="Fornecedor" value={form.supplier ?? ''} onChange={(e) => setForm({ ...form, supplier: e.target.value })} />}
          </>
        )}

        {step === 3 && (
          <>
            <h3>Etapa 3 · Valores</h3>
            {form.type === 'compra' ? (
              <>
                <input type="number" placeholder="Quantidade" value={form.quantity ?? ''} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} />
                <input type="number" placeholder="Valor unitário" value={form.unitValue ?? ''} onChange={(e) => setForm({ ...form, unitValue: Number(e.target.value) })} />
              </>
            ) : (
              <input type="number" placeholder="Valor total" value={form.totalValue ?? ''} onChange={(e) => setForm({ ...form, totalValue: Number(e.target.value) })} />
            )}
            <select value={form.moneyOrigin} onChange={(e) => setForm({ ...form, moneyOrigin: e.target.value as Launch['moneyOrigin'] })}>
              {state.admin.moneyOrigins.map((o) => <option key={o}>{o}</option>)}
            </select>
            <p>Total calculado: {brl(total)}</p>
          </>
        )}

        {step === 4 && (
          <>
            <h3>Etapa 4 · Pagamento</h3>
            <input type="date" value={form.dueDate ?? ''} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            <select value={form.paymentStatus} onChange={(e) => setForm({ ...form, paymentStatus: e.target.value as Launch['paymentStatus'] })}>
              {state.admin.statuses.map((s) => <option key={s}>{s}</option>)}
            </select>
            <label>
              Parcelado?
              <input
                type="checkbox"
                checked={Boolean(form.installment)}
                onChange={(e) =>
                  setForm({
                    ...form,
                    installment: e.target.checked
                      ? {
                          hasDownPayment: false,
                          installmentCount: 1,
                          installmentValue: total,
                          totalInterest: 0,
                          originalCost: total,
                          finalCost: total
                        }
                      : undefined
                  })
                }
              />
            </label>
            {form.installment && (
              <>
                <input
                  type="number"
                  placeholder="Qtd parcelas"
                  value={form.installment.installmentCount}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      installment: {
                        ...form.installment!,
                        installmentCount: Number(e.target.value),
                        installmentValue: Number((form.installment?.finalCost ?? total) / Number(e.target.value || 1))
                      }
                    })
                  }
                />
                <input
                  type="number"
                  placeholder="Juros total manual"
                  value={form.installment.totalInterest}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      installment: {
                        ...form.installment!,
                        totalInterest: Number(e.target.value),
                        finalCost: (form.installment?.originalCost ?? total) + Number(e.target.value)
                      }
                    })
                  }
                />
                <input
                  placeholder="Observação de juros"
                  value={form.installment.interestNote ?? ''}
                  onChange={(e) => setForm({ ...form, installment: { ...form.installment!, interestNote: e.target.value } })}
                />
                <small>
                  Custo original: {brl(form.installment.originalCost)} | Custo final: {brl(form.installment.finalCost)}
                </small>
              </>
            )}
            <label>
              <input type="checkbox" checked={Boolean(form.reimburseBuilder)} onChange={(e) => setForm({ ...form, reimburseBuilder: e.target.checked })} />
              Reembolso do construtor
            </label>
          </>
        )}

        {step === 5 && (
          <>
            <h3>Etapa 5 · Revisão</h3>
            <p>{form.description} • {form.type} • {brl(total)}</p>
            <button type="submit">Confirmar lançamento</button>
          </>
        )}

        {errors.length > 0 && (
          <div>
            {errors.map((error) => (
              <p key={error} style={{ color: '#9f2d2d', margin: 0 }}>{error}</p>
            ))}
          </div>
        )}

        <div className="actions">
          <button type="button" onClick={() => setStep((s) => Math.max(1, s - 1))}>Voltar</button>
          <button type="button" onClick={nextStep}>Próxima</button>
        <div className="actions">
          <button type="button" onClick={() => setStep((s) => Math.max(1, s - 1))}>Voltar</button>
          <button type="button" onClick={() => setStep((s) => Math.min(5, s + 1))}>Próxima</button>
        </div>
      </form>

      <div className="list">
        {state.launches.map((l) => (
          <article className="card" key={l.id}>
            <strong>{l.description}</strong>
            <p>{l.type} • {l.paymentStatus} • {l.reimburseBuilder ? 'Com reembolso' : 'Sem reembolso'}</p>
            <strong>{brl(l.totalValue)}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
