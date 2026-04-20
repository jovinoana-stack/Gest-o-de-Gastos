import { useStore } from '@/app/store';
import { useState } from 'react';

export function AdminPage() {
  const { state, dispatch } = useStore();
  const [key, setKey] = useState<keyof typeof state.admin>('categories');
  const [value, setValue] = useState('');

  const items = state.admin[key] as string[];

  const addItem = () => {
    dispatch({ type: 'ADD_ADMIN_ITEM', payload: { key, value } });
    setValue('');
  };


export function AdminPage() {
  const { state } = useStore();
  return (
    <section>
      <h2>Painel/Admin</h2>
      <div className="grid-kpi">
        <article className="card"><span>Categorias</span><strong>{state.admin.categories.length}</strong></article>
        <article className="card"><span>Tipos de entrada</span><strong>{state.admin.entryTypes.length}</strong></article>
        <article className="card"><span>Responsáveis</span><strong>{state.admin.responsibles.length}</strong></article>
        <article className="card"><span>Fornecedores</span><strong>{state.admin.suppliers.length}</strong></article>
      </div>

      <article className="card">
        <h3>Catálogos configuráveis</h3>
        <select value={key} onChange={(e) => setKey(e.target.value as keyof typeof state.admin)}>
          {Object.keys(state.admin).map((catalogKey) => (
            <option key={catalogKey} value={catalogKey}>{catalogKey}</option>
          ))}
        </select>
        <div className="actions">
          <input placeholder="Novo item" value={value} onChange={(e) => setValue(e.target.value)} />
          <button type="button" onClick={addItem}>Adicionar</button>
        </div>
        {items.map((item) => (
          <div key={item} className="actions">
            <span>{item}</span>
            <button type="button" onClick={() => dispatch({ type: 'REMOVE_ADMIN_ITEM', payload: { key, value: item } })}>Remover</button>
          </div>
        ))}
      </article>
      <p>Versão inicial com catálogo carregado em estado global; próxima iteração persiste no Supabase com CRUD completo.</p>
    </section>
  );
}
