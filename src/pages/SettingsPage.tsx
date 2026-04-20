import { useStore } from '@/app/store';

export function SettingsPage() {
  const { mode, setMode } = useStore();
  return (
    <section>
      <h2>Configurações</h2>
      <article className="card">
        <strong>Modo de uso</strong>
        <select value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}>
          <option value="visitor">Visitante</option>
          <option value="authenticated">Autenticado</option>
          <option value="shared">Compartilhado com Gustavo</option>
        </select>
        <p>Visitante não deve persistir dados de produção. Integração com autenticação será conectada ao Supabase na próxima iteração.</p>
      </article>
    </section>
  );
}
