import { useStore } from '@/app/store';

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
      <p>Versão inicial com catálogo carregado em estado global; próxima iteração persiste no Supabase com CRUD completo.</p>
    </section>
  );
}
