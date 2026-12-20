import type { AdPlan } from './types';

// Matches lovedbyneighbors.com pricing.
export const PLANS: AdPlan[] = [
  {
    id: 'week',
    name: 'Featured, 1 week',
    price: '$15',
    period: 'per week',
    perks: ['Top of your category', 'Featured badge', 'Shown on the home screen'],
  },
  {
    id: 'featured',
    name: 'Featured, monthly',
    price: '$40',
    period: 'per month',
    perks: ['Everything in weekly', 'Best value for ongoing visibility'],
  },
  {
    id: 'sponsor',
    name: 'Area Sponsor',
    price: '$150',
    period: 'per month',
    perks: ['Banner on the home screen for your area', 'Sponsor badge', 'Top of every search'],
  },
];
