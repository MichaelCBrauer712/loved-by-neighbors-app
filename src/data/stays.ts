// Places to stay: our own picks of hotels and resorts across the area, shown
// under any hotels that list themselves in the shared database. These are
// not partners or neighbor votes; each was checked as open in December 2026.

export interface StayPick {
  id: string;
  name: string;
  /** Town or neighborhood, shown on the card */
  area: string;
  /** Neighborhood slug in the shared database (areas table), for the area filter */
  areaSlug?: string;
  price: '$$' | '$$$' | '$$$$';
  /** The hotel's own website */
  website: string;
  blurb: string;
  blurbDe: string;
  beach?: boolean;
}

/** Heading groups, in display order */
export const STAY_GROUPS = [
  { id: 'gulf', en: 'On the beach in Naples', de: 'Direkt am Strand in Naples' },
  {
    id: 'town',
    en: 'In Old Naples, near Fifth Avenue and Third Street',
    de: 'In Old Naples, nahe Fifth Avenue und Third Street',
  },
  { id: 'more', en: 'More around Naples', de: 'Weitere in Naples' },
  { id: 'marco', en: 'Marco Island', de: 'Marco Island' },
  {
    id: 'nearby',
    en: 'Bonita Springs, Sanibel, Captiva and Everglades City',
    de: 'Bonita Springs, Sanibel, Captiva und Everglades City',
  },
] as const;

export type StayGroup = (typeof STAY_GROUPS)[number]['id'];

export const STAY_PICKS: (StayPick & { group: StayGroup })[] = [
  {
    id: 'ritz-naples',
    group: 'gulf',
    name: 'The Ritz-Carlton, Naples',
    area: 'Vanderbilt Beach',
    areaSlug: 'vanderbilt-beach',
    price: '$$$$',
    website: 'https://www.ritzcarlton.com/en/hotels/rswrz-the-ritz-carlton-naples/overview/',
    blurb:
      'The grand old name on Vanderbilt Beach, rebuilt with a new tower in 2023. A big spa, several restaurants and the Gulf right outside.',
    blurbDe:
      'Der große Klassiker am Vanderbilt Beach, 2023 mit einem neuen Turm wiedereröffnet. Großes Spa, mehrere Restaurants und der Golf direkt vor der Tür.',
    beach: true,
  },
  {
    id: 'four-seasons-naples',
    group: 'gulf',
    name: 'Naples Beach Club, A Four Seasons Resort',
    area: 'Gulf Shore Boulevard',
    price: '$$$$',
    website: 'https://www.fourseasons.com/naplesbeachclub/',
    blurb:
      'Opened in November 2025 where the old Naples Beach Hotel stood. A new resort on the sand, an easy walk or bike ride to Old Naples.',
    blurbDe:
      'Im November 2025 dort eröffnet, wo früher das Naples Beach Hotel stand. Ein neues Resort direkt am Sand, zu Fuß oder mit dem Rad nicht weit nach Old Naples.',
    beach: true,
  },
  {
    id: 'laplaya',
    group: 'gulf',
    name: 'LaPlaya Beach & Golf Resort',
    area: 'Vanderbilt Beach',
    areaSlug: 'vanderbilt-beach',
    price: '$$$$',
    website: 'https://www.laplayaresort.com/',
    blurb: 'A relaxed, upscale resort on Vanderbilt Beach, with its own golf course a short drive inland.',
    blurbDe:
      'Ein entspanntes, gehobenes Resort am Vanderbilt Beach, mit eigenem Golfplatz ein paar Autominuten landeinwärts.',
    beach: true,
  },
  {
    id: 'edgewater',
    group: 'gulf',
    name: 'Edgewater Beach Hotel',
    area: 'Gulf Shore Boulevard',
    price: '$$$$',
    website: 'https://www.opalcollection.com/edgewater/',
    blurb: 'An all-suite hotel on the beach, a good fit for families who want a kitchen and room to spread out.',
    blurbDe: 'Ein Hotel nur mit Suiten direkt am Strand. Gut für Familien, die eine Küche und mehr Platz möchten.',
    beach: true,
  },
  {
    id: 'vanderbilt-beach-resort',
    group: 'gulf',
    name: 'Vanderbilt Beach Resort',
    area: 'Vanderbilt Beach',
    areaSlug: 'vanderbilt-beach',
    price: '$$$',
    website: 'https://www.vanderbiltbeachresort.com/',
    blurb:
      'A smaller beachfront stay next to the Turtle Club restaurant, a little easier on the budget than its big neighbors.',
    blurbDe:
      'Ein kleineres Haus direkt am Strand neben dem Restaurant Turtle Club, etwas günstiger als die großen Nachbarn.',
    beach: true,
  },
  {
    id: 'olde-naples-hotel',
    group: 'town',
    name: 'Olde Naples Hotel',
    area: 'Third Street South',
    price: '$$$',
    website: 'https://www.opalcollection.com/olde-naples-hotel/',
    blurb:
      'New in May 2026, just off Third Street South, and named for the town’s first hotel. A short walk to the pier and the beach.',
    blurbDe:
      'Neu seit Mai 2026, gleich bei der Third Street South, benannt nach dem ersten Hotel der Stadt. Zu Fuß nicht weit zum Pier und zum Strand.',
  },
  {
    id: 'inn-on-fifth',
    group: 'town',
    name: 'Inn on Fifth',
    area: 'Fifth Avenue South',
    price: '$$$',
    website: 'https://www.innonfifth.com/',
    blurb:
      'Right on Fifth Avenue, so dinner, shops and the evening stroll are outside the front door. The beach is about ten minutes on foot.',
    blurbDe:
      'Direkt an der Fifth Avenue: Restaurants, Geschäfte und der Abendbummel liegen vor der Tür. Zum Strand sind es zu Fuß etwa zehn Minuten.',
  },
  {
    id: 'bellasera',
    group: 'town',
    name: 'Bellasera Resort',
    area: 'Fifth Avenue South',
    price: '$$$',
    website: 'https://www.bellaseranaples.com/',
    blurb: 'Suites with kitchens at the quieter end of Fifth Avenue, handy for longer stays.',
    blurbDe: 'Suiten mit Küche am ruhigeren Ende der Fifth Avenue, praktisch für längere Aufenthalte.',
  },
  {
    id: 'escalante',
    group: 'town',
    name: 'The Escalante',
    area: 'Old Naples',
    price: '$$$$',
    website: 'https://www.hotelescalante.com/',
    blurb: 'A small, quiet boutique hotel with garden villas, a block or two from the beach and Third Street.',
    blurbDe:
      'Ein kleines, ruhiges Boutiquehotel mit Garten-Villen, ein, zwei Blocks vom Strand und von der Third Street.',
  },
  {
    id: 'naples-bay-resort',
    group: 'town',
    name: 'Naples Bay Resort & Marina',
    area: 'Naples Bay, near Tin City',
    price: '$$$',
    website: 'https://www.naplesbayresort.com/',
    blurb: 'On the bay side with a marina and big pools. You can walk to Tin City and the Fifth Avenue end of town.',
    blurbDe:
      'An der Buchtseite, mit Yachthafen und großen Pools. Zu Fuß erreichen Sie Tin City und das Ende der Fifth Avenue.',
  },
  {
    id: 'cove-inn',
    group: 'town',
    name: 'Cove Inn on Naples Bay',
    area: 'Crayton Cove',
    price: '$$',
    website: 'https://www.coveinnnaples.com/',
    blurb:
      'A long-time, no-frills favorite on Crayton Cove, by the City Dock. Simple rooms in the middle of Old Naples.',
    blurbDe:
      'Ein langjähriger, einfacher Favorit an der Crayton Cove beim City Dock. Schlichte Zimmer mitten in Old Naples.',
  },
  {
    id: 'ritz-tiburon',
    group: 'more',
    name: 'The Ritz-Carlton Naples, Tiburón',
    area: 'North Naples',
    areaSlug: 'north-naples',
    price: '$$$$',
    website: 'https://www.ritzcarlton.com/en/hotels/rswgr-the-ritz-carlton-naples-tiburon/overview/',
    blurb:
      'A golf resort on two Greg Norman courses, freshly redone in 2026. Not on the beach, but a shuttle runs to its sister resort on Vanderbilt Beach.',
    blurbDe:
      'Ein Golfresort an zwei Plätzen von Greg Norman, 2026 neu gestaltet. Nicht am Strand, aber ein Shuttle fährt zum Schwesterhotel am Vanderbilt Beach.',
  },
  {
    id: 'inn-pelican-bay',
    group: 'more',
    name: 'Inn at Pelican Bay',
    area: 'Pelican Bay',
    areaSlug: 'pelican-bay',
    price: '$$$',
    website: 'https://www.innatpelicanbay.com/',
    blurb:
      'A calm, boutique-style hotel near the Waterside Shops and Artis–Naples, a few minutes’ drive from the beach.',
    blurbDe:
      'Ein ruhiges Hotel im Boutique-Stil nahe den Waterside Shops und Artis–Naples, ein paar Autominuten vom Strand.',
  },
  {
    id: 'compass-naples',
    group: 'more',
    name: 'Compass by Margaritaville Hotel Naples',
    area: 'Central Naples',
    areaSlug: 'central-naples',
    price: '$$',
    website: 'https://www.margaritavilleresorts.com/compass-hotel-naples',
    blurb: 'A newer, casual and fairly priced hotel opened in 2024. A good base if you plan to drive to the beaches.',
    blurbDe:
      'Ein neueres, lockeres Hotel zu fairen Preisen, eröffnet 2024. Eine gute Basis, wenn Sie mit dem Auto zu den Stränden fahren.',
  },
  {
    id: 'jw-marco',
    group: 'marco',
    name: 'JW Marriott Marco Island Beach Resort',
    area: 'Marco Island',
    areaSlug: 'marco-island',
    price: '$$$$',
    website: 'https://www.marriott.com/MRKFL',
    blurb: 'The big resort on Marco’s long beach, with pools, a spa and restaurants all on site.',
    blurbDe: 'Das große Resort am langen Strand von Marco, mit Pools, Spa und Restaurants auf dem Gelände.',
    beach: true,
  },
  {
    id: 'hilton-marco',
    group: 'marco',
    name: 'Hilton Marco Island Beach Resort & Spa',
    area: 'Marco Island',
    areaSlug: 'marco-island',
    price: '$$$',
    website: 'https://www.hilton.com/en/hotels/mrkmhhf-hilton-marco-island-beach-resort-and-spa/',
    blurb: 'A beachfront resort where every room looks out at the Gulf, a little quieter than the JW next door.',
    blurbDe: 'Ein Strandresort, in dem jedes Zimmer zum Golf blickt, etwas ruhiger als das JW nebenan.',
    beach: true,
  },
  {
    id: 'hyatt-coconut-point',
    group: 'nearby',
    name: 'Hyatt Regency Coconut Point Resort & Spa',
    area: 'Bonita Springs',
    areaSlug: 'bonita-springs',
    price: '$$$',
    website: 'https://www.hyatt.com/hyatt-regency/naprn-hyatt-regency-coconut-point-resort-and-spa',
    blurb: 'A family resort on Estero Bay with a water slide and a boat to its own island beach. Recently renovated.',
    blurbDe:
      'Ein Familienresort an der Estero Bay mit Wasserrutsche und einem Boot zum eigenen Inselstrand. Vor Kurzem renoviert.',
  },
  {
    id: 'sundial',
    group: 'nearby',
    name: 'Sundial Beach Resort & Spa',
    area: 'Sanibel Island',
    price: '$$$',
    website: 'https://www.sundialresort.com/',
    blurb: 'Condo-style suites on Sanibel’s shelling beach, reopened in 2025 after the hurricane repairs.',
    blurbDe:
      'Suiten im Apartment-Stil am Muschelstrand von Sanibel, 2025 nach den Hurrikan-Reparaturen wiedereröffnet.',
    beach: true,
  },
  {
    id: 'south-seas',
    group: 'nearby',
    name: 'South Seas',
    area: 'Captiva Island',
    price: '$$$$',
    website: 'https://www.southseas.com/',
    blurb:
      'A large resort at the tip of Captiva, rebuilt after Hurricane Ian, with a marina, golf and a new water park.',
    blurbDe:
      'Ein großes Resort an der Spitze von Captiva, nach Hurrikan Ian neu aufgebaut, mit Yachthafen, Golf und einem neuen Wasserpark.',
    beach: true,
  },
  {
    id: 'ivey-house',
    group: 'nearby',
    name: 'Ivey House',
    area: 'Everglades City',
    areaSlug: 'everglades-city',
    price: '$$',
    website: 'https://www.iveyhouse.com/',
    blurb: 'A small, simple inn in Everglades City, with its own kayak and boat tours into the Ten Thousand Islands.',
    blurbDe:
      'Ein kleines, einfaches Gasthaus in Everglades City, mit eigenen Kajak- und Bootstouren in die Ten Thousand Islands.',
  },
];
