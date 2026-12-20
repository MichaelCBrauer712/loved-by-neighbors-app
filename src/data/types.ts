// Shapes the app expects from the shared Loved by Neighbors database.
// The website and the app read the same records; src/data/api.ts maps
// whatever the website's API returns into these types.

export type AreaId = string;
export type CategoryId = string;

export interface Area {
  id: AreaId;
  name: string; // "Naples", "Fort Myers"
  county: 'Collier' | 'Lee';
}

export interface Category {
  id: CategoryId;
  name: string; // "Real Estate", "Restaurants"
  icon: string; // Ionicons name
  /** Shown in the "Visiting Naples" section for tourists */
  forVisitors?: boolean;
}

/** What a business has paid for. Drives ordering and badges. */
export type Placement = 'sponsor' | 'featured' | 'standard';

export interface Business {
  id: string;
  name: string;
  categoryId: CategoryId;
  areaIds: AreaId[];
  description: string;
  phone?: string;
  website?: string;
  address?: string;
  imageUrl?: string;
  placement: Placement;
  /** ISO date the paid placement ends; after it the listing drops to standard */
  placementEndsAt?: string;
  /** "Recommended in Naples Neighbors" style social proof */
  neighborRecommendations?: number;
}

export interface FacebookGroup {
  id: string;
  name: string; // "Naples Neighbors"
  areaId: AreaId;
  url: string;
  members?: number;
}

export interface AdPlan {
  id: string;
  name: string;
  price: string; // "$15"
  period: string; // "per week"
  perks: string[];
}

export interface Directory {
  areas: Area[];
  categories: Category[];
  businesses: Business[];
  groups: FacebookGroup[];
  plans: AdPlan[];
  updatedAt: string;
}
