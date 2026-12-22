import type { ReactNode } from 'react';
import { PassContext, PREVIEW_UNLOCK } from './context';
import { PASS_PRICE_FALLBACK } from './passStore';

// The web preview has no Google Play. The guide stays locked unless this is a
// preview build.
export function VisitorPassProvider({ children }: { children: ReactNode }) {
  return (
    <PassContext.Provider
      value={{
        active: PREVIEW_UNLOCK,
        expiresAt: null,
        price: PASS_PRICE_FALLBACK,
        ready: false,
        buying: false,
        error: null,
        buy: () => {},
        redeemReviewCode: async () => false,
        preview: PREVIEW_UNLOCK,
      }}
    >
      {children}
    </PassContext.Provider>
  );
}
