import { StoreSettings } from '@/types/database';
import { INITIAL_SETTINGS } from '@/lib/constants/seed';

export interface DeliveryCalculation {
  fee: number;
  isFree: boolean;
  reason: 'empty' | 'free_setting' | 'free_threshold' | 'standard';
  baseFee: number;
  freeAbove: number;
}

/**
 * Returns true if the store is configured to offer free delivery regardless of order amount.
 */
export function isStoreDeliveryFree(
  rules?: Partial<StoreSettings['delivery_rules']> | null
): boolean {
  if (!rules) return false;
  const rawBaseFee = Number(rules.default_fee ?? INITIAL_SETTINGS.delivery_rules.default_fee);
  return Boolean(rules.is_free_delivery) || !Number.isFinite(rawBaseFee) || rawBaseFee <= 0;
}

/**
 * Calculates the authoritative storefront & checkout delivery fee from admin store settings.
 */
export function calculateDeliveryFee(
  subtotal: number,
  rules?: Partial<StoreSettings['delivery_rules']> | null
): DeliveryCalculation {
  const resolved = rules || INITIAL_SETTINGS.delivery_rules;
  const rawBaseFee = Number(resolved.default_fee ?? INITIAL_SETTINGS.delivery_rules.default_fee);
  const baseFee = Number.isFinite(rawBaseFee) && rawBaseFee > 0 ? rawBaseFee : 0;
  const rawFreeAbove = Number(
    resolved.free_delivery_above ?? INITIAL_SETTINGS.delivery_rules.free_delivery_above
  );
  const freeAbove = Number.isFinite(rawFreeAbove) && rawFreeAbove > 0 ? rawFreeAbove : 0;

  if (subtotal <= 0) {
    return {
      fee: 0,
      isFree: Boolean(resolved.is_free_delivery) || baseFee === 0,
      reason: 'empty',
      baseFee,
      freeAbove,
    };
  }

  if (resolved.is_free_delivery || baseFee === 0) {
    return {
      fee: 0,
      isFree: true,
      reason: 'free_setting',
      baseFee,
      freeAbove,
    };
  }

  if (freeAbove > 0 && subtotal >= freeAbove) {
    return {
      fee: 0,
      isFree: true,
      reason: 'free_threshold',
      baseFee,
      freeAbove,
    };
  }

  return {
    fee: baseFee,
    isFree: false,
    reason: 'standard',
    baseFee,
    freeAbove,
  };
}

/**
 * Formats a delivery fee amount as "Free" / "ফ্রি" when 0, or "৳<amount>" otherwise.
 */
export function formatDeliveryFeeLabel(fee: number, lang: 'en' | 'bn' = 'en'): string {
  if (fee <= 0) {
    return lang === 'bn' ? 'ফ্রি' : 'Free';
  }
  return `৳${fee}`;
}
