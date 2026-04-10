import { FormEvent, useState } from 'react';
import { brl } from '@/components/Currency';
import { useStore } from '@/app/store';
import { Entry } from '@/domain/types';

export function EntriesPage() {
  const { state, dispatch } = useStore();
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    description: '',
    value: 0,
    observation: '',
    responsible: state.admin.responsibles[0] ?? '',
    entryType: 'reserva_manual' as Entry['entryType'],
    origin: 'reserva' as Entry['origin']
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'ADD_ENTRY', payload: { ...form, id: crypto.randomUUID(), createdAt: new Date().toISOString() } });
    setForm((s) => ({ ...s, description: '', value: 0, observation: '' }));
  };

  return (
    <section>
      <h2>Entradas</h2>
      <form className="card" onSubmit={onSubmit}>
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        <input placeholder="Descrição" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        <input type="number" step="0.01" placeholder="Valor" value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} required />
        <select value={form.entryType} onChange={(e) => setForm({ ...form, entryType: e.target.value as Entry['entryType'] })}>
          {state.admin.entryTypes.map((i) => <option key={i}>{i}</option>)}
        </select>
        <select value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value as Entry['origin'] })}>
          {state.admin.moneyOrigins.map((i) => <option key={i}>{i}</option>)}
        </select>
        <textarea placeholder="Observação" value={form.observation} onChange={(e) => setForm({ ...form, observation: e.target.value })} />
        <button type="submit">Adicionar entrada</button>
      </form>

      <div className="list">
        {state.entries.map((i) => (
          <article className="card" key={i.id}>
            <strong>{i.description}</strong>
            <p>{i.entryType} • {i.origin}</p>
            <small>{i.date}</small>
            <strong>{brl(i.value)}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
