import { createContext, useContext } from 'react';

export interface VisitorPass {
  /** true while the 30-day pass is active (or in a preview build) */
  active: boolean;
  expiresAt: number | null;
  /** Price from Google Play, e.g. "$2.99" */
  price: string;
  /** Store is connected and the product loaded */
  ready: boolean;
  buying: boolean;
  error: string | null;
  buy: () => void;
  /** Unlock with the app reviewers' code. Resolves false if the code is wrong. */
  redeemReviewCode: (code: string) => Promise<boolean>;
  /** Preview builds unlock the guide for testing without paying */
  preview: boolean;
}

export const PassContext = createContext<VisitorPass | null>(null);

export function useVisitorPass() {
  const v = useContext(PassContext);
  if (!v) throw new Error('useVisitorPass must be used inside VisitorPassProvider');
  return v;
}

export const PREVIEW_UNLOCK = process.env.EXPO_PUBLIC_GUIDE_PREVIEW === '1';
