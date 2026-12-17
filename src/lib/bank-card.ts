import settings from './linkraft-checkout-settings.json';

export interface BankCard {
  enabled: boolean;
  accountName: string;
  bankName: string;
  accountNumber: string;
  currency: string;
  swift?: string;
  instructions?: string;
}

// The buyer's transfer card always reads the active site version.
export function confirmedBank(): BankCard | null {
  const bank = (settings.methods as { BANK_TRANSFER?: BankCard }).BANK_TRANSFER;
  return bank?.enabled ? bank : null;
}

// This branch is removed, along with the pending JSON module, from Vite production builds.
export async function bankForMerchantReview(): Promise<BankCard | null> {
  if (import.meta.env.DEV && import.meta.hot) {
    const review = (await import('./linkraft-checkout-review.json')).default as { details: BankCard } | null;
    return review?.details ?? null;
  }
  return null;
}