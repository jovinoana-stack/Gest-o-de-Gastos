import { AppState } from './types';

export const computeDashboard = (state: AppState) => {
  const totalEntries = state.entries.reduce((acc, i) => acc + i.value, 0);
  const totalPaid = state.launches.filter((l) => l.paymentStatus === 'pago').reduce((acc, i) => acc + i.totalValue, 0);
  const totalPending = state.launches.filter((l) => l.paymentStatus !== 'pago').reduce((acc, i) => acc + i.totalValue, 0);
  const totalInvested = totalPaid + totalPending;

  const totalReceivableBuilder = state.reimbursements.reduce((acc, i) => acc + i.totalReceivable, 0);
  const totalReceivedBuilder = state.reimbursements.reduce((acc, i) => acc + i.totalReceived, 0);

  const budgetPlanned = state.budgets.reduce((acc, b) => acc + b.planned, 0);
  const budgetRealized = state.budgets.reduce((acc, b) => acc + b.realized, 0);

  const caixaBalance = state.financing.financedValue + state.financing.entryValue + state.financing.subsidyValue - state.financing.builderSpent;

  return {
    balance: totalEntries - totalInvested + totalReceivedBuilder,
    totalInvested,
    totalPaid,
    totalPending,
    totalReceivableBuilder,
    totalReceivedBuilder,
    budgetPlanned,
    budgetRealized,
    caixaBalance
  };
};

export const reimbursementStatus = (totalReceivable: number, totalReceived: number): 'pendente' | 'quitado' =>
  totalReceived >= totalReceivable ? 'quitado' : 'pendente';
