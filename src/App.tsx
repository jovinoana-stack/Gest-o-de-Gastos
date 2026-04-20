import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { DashboardPage } from '@/pages/DashboardPage';
import { EntriesPage } from '@/pages/EntriesPage';
import { LaunchesPage } from '@/pages/LaunchesPage';
import { FinancingPage } from '@/pages/FinancingPage';
import { BuilderPage } from '@/pages/BuilderPage';
import { AdminPage } from '@/pages/AdminPage';
import { TaxRatesPage } from '@/pages/TaxRatesPage';
import { BudgetsPage } from '@/pages/BudgetsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import { useStore } from '@/app/store';

function ModeSelector() {
  const { mode, setMode } = useStore();
  return (
    <div className="mode-switch">
      <span>Modo:</span>
      <select value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}>
        <option value="visitor">Visitante</option>
        <option value="authenticated">Autenticado</option>
        <option value="shared">Compartilhado (Gustavo)</option>
      </select>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <ModeSelector />
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/entradas" element={<EntriesPage />} />
          <Route path="/lancamentos" element={<LaunchesPage />} />
          <Route path="/financiamento" element={<FinancingPage />} />
          <Route path="/taxas-caixa" element={<TaxRatesPage />} />
          <Route path="/orcamentos" element={<BudgetsPage />} />
          <Route path="/construtor" element={<BuilderPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/configuracoes" element={<SettingsPage />} />
          <Route path="/taxas-caixa" element={<PlaceholderPage title="Taxas Caixa" />} />
          <Route path="/orcamentos" element={<PlaceholderPage title="Orçamentos" />} />
          <Route path="/construtor" element={<BuilderPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/configuracoes" element={<PlaceholderPage title="Configurações" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
