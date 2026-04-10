import { AppState } from '@/domain/types';

export const seedState: AppState = {
  entries: [],
  launches: [],
  reimbursements: [],
  budgets: [
    { id: crypto.randomUUID(), category: 'Estrutura', planned: 60000, realized: 12000 },
    { id: crypto.randomUUID(), category: 'Acabamento', planned: 40000, realized: 5000 }
  ],
  financing: {
    financedValue: 220000,
    entryValue: 30000,
    subsidyValue: 18000,
    caixaReleased: 30000,
    builderSpent: 0
  },
  admin: {
    categories: ['Serviço', 'Mão de obra', 'Cartório', 'Material'],
    entryTypes: ['reserva_manual', 'pix_recebido', 'aporte_casal', 'credito_habitacional'],
    responsibles: ['Você', 'Gustavo'],
    suppliers: ['Leroy', 'Telhanorte', 'Fornecedor Local'],
    statuses: ['pendente', 'parcial', 'pago'],
    paymentMethods: ['PIX', 'Cartão', 'Boleto', 'Transferência'],
    moneyOrigins: ['pessoal', 'financiamento', 'caixa_credito_habitacional', 'reserva']
  }
};
