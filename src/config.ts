// The app reads the same Supabase database as lovedbyneighbors.com.
// These are the website's public, read-only values (the same ones its pages
// send to every browser). Row Level Security only lets them read published
// listings, areas and categories.
export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://awhleaorofugfuawykxp.supabase.co';
export const SUPABASE_ANON_KEY =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3aGxlYW9yb2Z1Z2Z1YXd5a3hwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3Njc5MDUsImV4cCI6MjExMjM0MzkwNX0.bT0Xh5Yzi-nZBVEaTfpP-cvVENzcUdMq_08FmWPPns8';

export const WEBSITE = 'https://lovedbyneighbors.com';
export const LIST_YOUR_BUSINESS_URL = `${WEBSITE}/list-your-business/`;
export const CONTACT_URL = `${WEBSITE}/contact/`;
export const PRIVACY_URL = `${WEBSITE}/privacy/`;
export const RECOMMEND_URL = `${WEBSITE}/recommend-a-business/`;
export const businessPageUrl = (slug: string) => `${WEBSITE}/${slug}/`;
