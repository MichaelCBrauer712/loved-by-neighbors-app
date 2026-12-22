import { useIAP, type Purchase } from 'expo-iap';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { PassContext, PREVIEW_UNLOCK } from './context';
import { creditPurchase, getPassExpiry, grantReviewPass, PASS_PRICE_FALLBACK, PASS_PRODUCT_ID } from './passStore';
import { isReviewCode } from './reviewCode';

// Google Play purchase flow for the Naples Visitor Pass (Android).
export function VisitorPassProvider({ children }: { children: ReactNode }) {
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [buying, setBuying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const handled = useRef(new Set<string>());

  const finishRef = useRef<((p: Purchase) => Promise<void>) | null>(null);

  const handlePurchase = useCallback(async (p: Purchase) => {
    if (p.productId !== PASS_PRODUCT_ID || p.purchaseState !== 'purchased') return;
    const txId = p.purchaseToken ?? p.id;
    if (handled.current.has(txId)) return;
    handled.current.add(txId);
    const exp = await creditPurchase(txId, p.transactionDate);
    setExpiresAt(exp);
    setNow(Date.now());
    await finishRef.current?.(p);
  }, []);

  const { connected, products, availablePurchases, fetchProducts, getAvailablePurchases, requestPurchase, finishTransaction } =
    useIAP({
      onPurchaseSuccess: (p) => {
        setBuying(false);
        setError(null);
        handlePurchase(p).catch(() => setError('Your payment went through, but the pass did not save. Reopen the app to retry.'));
      },
      onPurchaseError: (e) => {
        setBuying(false);
        if (String(e.code).includes('cancel')) return;
        setError(e.message || 'The purchase did not go through.');
      },
    });

  useEffect(() => {
    finishRef.current = (p) => finishTransaction({ purchase: p, isConsumable: true });
  }, [finishTransaction]);

  useEffect(() => {
    getPassExpiry().then(setExpiresAt);
  }, []);

  // Load the product, and pick up any purchase that was paid but not finished
  // (for example if the app closed mid-purchase).
  useEffect(() => {
    if (!connected) return;
    fetchProducts({ skus: [PASS_PRODUCT_ID], type: 'in-app' }).catch(() => {});
    getAvailablePurchases().catch(() => {});
  }, [connected, fetchProducts, getAvailablePurchases]);

  useEffect(() => {
    availablePurchases.forEach((p) => handlePurchase(p).catch(() => {}));
  }, [availablePurchases, handlePurchase]);

  // Re-check expiry every minute so the lock comes back on time.
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  const product = products.find((p) => p.id === PASS_PRODUCT_ID);

  const buy = useCallback(() => {
    setError(null);
    if (!product) {
      setError('The store is not ready yet. Check your connection and try again.');
      return;
    }
    setBuying(true);
    requestPurchase({ type: 'in-app', request: { google: { skus: [PASS_PRODUCT_ID] }, apple: { sku: PASS_PRODUCT_ID } } }).catch(
      () => setBuying(false),
    );
  }, [product, requestPurchase]);

  const redeemReviewCode = useCallback(async (code: string) => {
    if (!(await isReviewCode(code))) return false;
    setExpiresAt(await grantReviewPass());
    setNow(Date.now());
    return true;
  }, []);

  const active = PREVIEW_UNLOCK || (expiresAt != null && expiresAt > now);

  return (
    <PassContext.Provider
      value={{
        active,
        expiresAt,
        price: product?.displayPrice ?? PASS_PRICE_FALLBACK,
        ready: connected && !!product,
        buying,
        error,
        buy,
        redeemReviewCode,
        preview: PREVIEW_UNLOCK,
      }}
    >
      {children}
    </PassContext.Provider>
  );
}
