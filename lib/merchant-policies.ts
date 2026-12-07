/**
 * Merchant policies — the retailer's own published rules, named.
 * Sources: NuventoShop conversion research (7 Dec 2026) — live fetches and
 * official help/terms pages of Amazon.in, Flipkart, Myntra and Nykaa.
 * These are the MERCHANT's rules, not NuventoShop's: NuventoShop never
 * handles delivery, returns or payment. If a rule changes, update it here.
 */
export interface MerchantPolicy {
  label: string;
  /** Free-delivery rule as the merchant publishes it. */
  freeDelivery: string;
  /** Return/replacement window as the merchant publishes it. */
  returns: string;
  /** Genuineness promise as the merchant publishes it. */
  genuine: string;
  /** Cash on Delivery available on this merchant. */
  cod: boolean;
  /** Free-gift offer as the merchant publishes it (order-level, not per item). */
  gift?: string;
}

export const merchantPolicies: Record<string, MerchantPolicy> = {
  amazon: {
    label: 'Amazon',
    freeDelivery: 'Free delivery above ₹499',
    returns: '7–30 day returns',
    genuine: 'Secure transaction',
    cod: true,
  },
  flipkart: {
    label: 'Flipkart',
    freeDelivery: 'Delivery charges as per checkout',
    returns: '7-day return · 30-day replacement',
    genuine: 'Only genuine products',
    cod: true,
  },
  myntra: {
    label: 'Myntra',
    freeDelivery: 'Free shipping above ₹799',
    returns: 'Easy returns & exchange',
    genuine: '100% original products',
    cod: true,
  },
  nykaa: {
    label: 'Nykaa',
    freeDelivery: 'Free shipping above ₹499',
    returns: '15-day easy returns',
    genuine: '100% genuine products',
    cod: true,
    gift: 'Free gift on orders above ₹999',
  },
};

export function getMerchantPolicy(source: string): MerchantPolicy {
  return merchantPolicies[source] ?? {
    label: 'the store',
    freeDelivery: 'Delivery as per store checkout',
    returns: 'Returns as per store policy',
    genuine: 'Genuine products',
    cod: false,
  };
}
