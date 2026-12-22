import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../config';
import { PREVIEW_UNLOCK } from '../pass/context';

// Anonymous tap totals, so businesses can be shown what the app sends them.
// Only the listing and the kind of tap are sent; the database adds 1 to that
// day's total (supabase/migrations/*_listing_taps.sql). Sending anything more
// means updating the privacy policy and Google Play's Data safety form first.
export type TapAction = 'call' | 'website' | 'directions' | 'booking' | 'deal';
export type Listing = `business:${string}` | `place:${string}`;

// Our own test builds would inflate the numbers.
const COUNTING = !__DEV__ && !PREVIEW_UNLOCK;

/** Counts one tap. Never waits and never fails: a lost count must not hold up the visitor. */
export function countTap(listing: Listing, action: TapAction) {
  if (!COUNTING) return;
  fetch(`${SUPABASE_URL}/rest/v1/rpc/record_tap`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ p_listing: listing, p_action: action }),
  }).catch(() => {});
}
