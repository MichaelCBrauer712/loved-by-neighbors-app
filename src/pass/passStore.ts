import AsyncStorage from '@react-native-async-storage/async-storage';

// The Naples Visitor Pass is a Google Play "consumable" product. Each purchase
// unlocks the guide for 30 days on this phone; buying again (for example on
// the next trip) adds another 30 days.
export const PASS_PRODUCT_ID = 'naples_visitor_pass_30d';
export const PASS_DAYS = 30;
export const PASS_PRICE_FALLBACK = '$2.99';

const EXPIRES_KEY = 'lbn.pass.expiresAt';
const SEEN_KEY = 'lbn.pass.seenTransactions';
const DAY = 24 * 60 * 60 * 1000;

/** Unlock for 30 days from now without a purchase. Entering a code again never stacks days. */
export async function grantReviewPass(): Promise<number> {
  const expires = Math.max((await getPassExpiry()) ?? 0, Date.now() + PASS_DAYS * DAY);
  await AsyncStorage.setItem(EXPIRES_KEY, String(expires));
  return expires;
}

export async function getPassExpiry(): Promise<number | null> {
  const v = await AsyncStorage.getItem(EXPIRES_KEY).catch(() => null);
  return v ? Number(v) : null;
}

/**
 * Credit 30 days for a purchase. Safe to call twice for the same purchase:
 * each transaction is only counted once.
 */
export async function creditPurchase(transactionId: string, purchasedAt: number): Promise<number> {
  const seen: string[] = JSON.parse((await AsyncStorage.getItem(SEEN_KEY).catch(() => null)) ?? '[]');
  const current = (await getPassExpiry()) ?? 0;
  if (seen.includes(transactionId)) return current;
  const start = Math.max(Date.now(), current, purchasedAt || 0);
  const expires = (current > Date.now() ? current : start) + PASS_DAYS * DAY;
  await AsyncStorage.multiSet([
    [EXPIRES_KEY, String(expires)],
    [SEEN_KEY, JSON.stringify([...seen, transactionId].slice(-50))],
  ]);
  return expires;
}
