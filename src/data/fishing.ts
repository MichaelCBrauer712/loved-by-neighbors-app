// Local Gulf fish and visitor fishing rules, shown at the top of the guide's
// Fishing section. Researched December 2026 (FWC, WGCU, FishingBooker Naples
// guide). Rules change often: keep FISHING_RULES short and point to FWC.
// German lives in src/i18n/de.ts (DE_FISH, DE_FISHING_RULES), keyed by id.

export interface Fish {
  id: string;
  name: string;
  season: string;
  text: string;
}

export const FISH: Fish[] = [
  {
    id: 'snook',
    name: 'Snook',
    season: 'Best March to October',
    text: 'The fish Naples anglers brag about. Hard-fighting, with a black stripe down its side, found along mangroves, docks, passes and right in the beach surf in summer.',
  },
  {
    id: 'redfish',
    name: 'Redfish',
    season: 'Spring and fall',
    text: 'Copper-colored with a black spot near the tail. Tails up on shallow flats and oyster bars in the backwater.',
  },
  {
    id: 'tarpon',
    name: 'Tarpon',
    season: 'April to July',
    text: 'The "silver king." Can top 100 pounds and jumps clear out of the water when hooked. Almost always released.',
  },
  {
    id: 'trout',
    name: 'Spotted seatrout',
    season: 'Year-round, best in cooler months',
    text: 'A good-eating fish over grass flats in the bays. A great target for families and beginners.',
  },
  {
    id: 'sheepshead',
    name: 'Sheepshead',
    season: 'Winter and early spring',
    text: 'Black and white stripes and human-like teeth for crunching barnacles. Hangs around docks, bridges and jetties.',
  },
  {
    id: 'pompano',
    name: 'Pompano',
    season: 'Winter and spring',
    text: 'A small, silvery surf fish that is one of the best-tasting fish in Florida. Caught from the beach with sand fleas.',
  },
  {
    id: 'snapper',
    name: 'Mangrove snapper',
    season: 'Summer is best',
    text: 'Smart, quick and delicious. Found everywhere from the mangroves to the offshore wrecks.',
  },
  {
    id: 'grouper',
    name: 'Grouper',
    season: 'Cooler months offshore',
    text: 'Gag and red grouper live on the offshore reefs and ledges. The grouper sandwich is a Gulf Coast classic.',
  },
  {
    id: 'mackerel',
    name: 'Spanish mackerel and kingfish',
    season: 'Spring and fall runs',
    text: 'Fast, toothy fish that follow the bait schools along the coast. Look for diving birds.',
  },
  {
    id: 'goliath',
    name: 'Goliath grouper',
    season: 'Year-round',
    text: 'A giant that can weigh more than 400 pounds, living around wrecks and pilings. Protected: if you hook one, let it go.',
  },
];

export const FISHING_RULES = {
  title: 'Before you fish',
  points: [
    'On a licensed fishing charter, the boat\'s license covers you.',
    'On your own, visitors need a Florida saltwater license: $17 for 3 days, $30 for 7 days or $47 for a year (FWC, 2026).',
    'Snook are catch and release on the Gulf coast from December 1 through the end of February.',
    'Tarpon are catch and release unless you buy a special tag. Goliath grouper must be released.',
    'Size limits, bag limits and seasons change often. Check the free Fish Rules app or myfwc.com before you keep anything.',
  ],
  link: 'https://myfwc.com/',
};
