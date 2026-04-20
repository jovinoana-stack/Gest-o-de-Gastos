import { Launch } from './types';

export function validateLaunchDraft(form: Partial<Launch>, step: number): string[] {
  const errors: string[] = [];

  if (step >= 2) {
    if (!form.description?.trim()) errors.push('Descrição é obrigatória.');
    if (!form.category?.trim()) errors.push('Categoria é obrigatória.');
    if (!form.responsible?.trim()) errors.push('Responsável é obrigatório.');
  }

  if (step >= 3) {
    const total = form.type === 'compra' ? (form.quantity ?? 0) * (form.unitValue ?? 0) : (form.totalValue ?? 0);
    if (total <= 0) errors.push('Valor total deve ser maior que zero.');
  }

  if (step >= 4) {
    if (!form.paymentStatus) errors.push('Status de pagamento é obrigatório.');
  }

  return errors;
}
