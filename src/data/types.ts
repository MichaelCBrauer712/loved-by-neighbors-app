// App-side shapes. src/data/api.ts maps the website's Supabase rows into these.

export interface Area {
  id: string;
  slug: string;
  name: string;
}

export interface Category {
  id: string;
  name: string; // "Plumbing"
  group: string; // "Home services"
  icon: string; // Ionicons name
  forVisitors: boolean;
}

/** What a business has paid for. Drives ordering and badges. */
export type Placement = 'sponsor' | 'featured' | 'standard';

export interface Business {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  areaIds: string[];
  phone?: string;
  website?: string;
  placement: Placement;
  recommendations: number;
  googleRating?: number;
  googleReviewCount?: number;
  tags: string[];
  yearsInBusiness?: number;
  licenseVerified: boolean;
  /** Paid listings only: their own booking page. */
  bookingUrl?: string;
  /** Restaurants: cuisine tags such as Italian, Seafood. */
  cuisines: string[];
  /** Storefront location, when the business has one. */
  latitude?: number;
  longitude?: number;
}

export interface FacebookGroup {
  id: string;
  name: string;
  areaId: string;
  /** null until the real group link is added in src/data/groups.ts */
  url: string | null;
}

export interface AdPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  perks: string[];
}

export interface Directory {
  areas: Area[];
  categories: Category[];
  businesses: Business[];
  groups: FacebookGroup[];
  plans: AdPlan[];
  fetchedAt: string;
}
