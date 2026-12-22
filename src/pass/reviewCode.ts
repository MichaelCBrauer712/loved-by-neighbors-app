import { CryptoDigestAlgorithm, digestStringAsync } from 'expo-crypto';

// Google Play reviewers can't buy the pass, but must be able to open the whole
// guide. They type a reusable code from the Play Console "Sign-in details" form.
// Only its hash is kept here, so the code can't be read out of the app. To
// retire a code, replace the hash and ship a new build.
const REVIEW_CODE_SHA256 = 'a12cde6bbd5b186b0566fbf3f430986cc470a53bce285855b6e4994e7f671bc8';

export async function isReviewCode(input: string): Promise<boolean> {
  const code = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!code) return false;
  return (await digestStringAsync(CryptoDigestAlgorithm.SHA256, `lbn-review:${code}`)) === REVIEW_CODE_SHA256;
}
