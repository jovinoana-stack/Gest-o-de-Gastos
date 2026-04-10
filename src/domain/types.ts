export type UUID = string;

export type MoneyOrigin = 'pessoal' | 'financiamento' | 'caixa_credito_habitacional' | 'reserva';

export type EntryType = 'reserva_manual' | 'pix_recebido' | 'aporte_casal' | 'credito_habitacional';

export type LaunchType = 'despesa' | 'compra' | 'orcamento_convertido';

export type PaymentStatus = 'pendente' | 'pago' | 'parcial';

export interface Entry {
  id: UUID;
  date: string;
  description: string;
  value: number;
  observation?: string;
  responsible: string;
  entryType: EntryType;
  origin: MoneyOrigin;
  createdAt: string;
}

export interface InstallmentPlan {
  hasDownPayment: boolean;
  downPayment?: number;
  installmentCount: number;
  installmentValue: number;
  totalInterest: number;
  interestNote?: string;
  originalCost: number;
  finalCost: number;
}

export interface Reimbursement {
  id: UUID;
  launchId: UUID;
  totalReceivable: number;
  totalReceived: number;
  status: 'pendente' | 'quitado';
  receipts: Array<{ id: UUID; date: string; value: number; note?: string }>;
}

export interface Launch {
  id: UUID;
  type: LaunchType;
  date: string;
  description: string;
  category: string;
  responsible: string;
  observation?: string;
  supplier?: string;
  quantity?: number;
  unitValue?: number;
  totalValue: number;
  moneyOrigin: MoneyOrigin;
  dueDate?: string;
  paymentStatus: PaymentStatus;
  installment?: InstallmentPlan;
  reimburseBuilder: boolean;
  createdAt: string;
}

export interface FinancingState {
  financedValue: number;
  entryValue: number;
  subsidyValue: number;
  caixaReleased: number;
  builderSpent: number;
}

export interface BudgetItem {
  id: UUID;
  category: string;
  planned: number;
  realized: number;
}

export interface AdminCatalog {
  categories: string[];
  entryTypes: EntryType[];
  responsibles: string[];
  suppliers: string[];
  statuses: PaymentStatus[];
  paymentMethods: string[];
  moneyOrigins: MoneyOrigin[];
}

export interface AppState {
  entries: Entry[];
  launches: Launch[];
  reimbursements: Reimbursement[];
  budgets: BudgetItem[];
  financing: FinancingState;
  admin: AdminCatalog;
}
