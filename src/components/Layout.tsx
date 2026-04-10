import { NavLink } from 'react-router-dom';

const items = [
  ['/', 'Dashboard'],
  ['/entradas', 'Entradas'],
  ['/lancamentos', 'Lançamentos'],
  ['/financiamento', 'Financiamento'],
  ['/taxas-caixa', 'Taxas Caixa'],
  ['/orcamentos', 'Orçamentos'],
  ['/construtor', 'Construtor'],
  ['/admin', 'Painel/Admin'],
  ['/configuracoes', 'Configurações']
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <h1>Gestão de Gastos</h1>
        <p>Construção</p>
        <nav>
          {items.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
