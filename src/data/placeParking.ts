// Where to park for each guide place. Only places we could check are listed;
// PlaceCard gives the rest a "find parking" map search instead of a guess.
// Sources, December 2026: artisnaples.org/visit/parking, naplesgarden.org,
// paradisecoast.com (Waterside Shops), floridastateparks.org,
// visitfortmyers.com (Sanibel $5 an hour, dog beach free), and parking.ts.
// German lives in src/i18n/de.ts (DE_PARKING_NOTES).

export type ParkingNoteId =
  | 'fifth'
  | 'third'
  | 'design'
  | 'dock'
  | 'waterside'
  | 'artis'
  | 'garden'
  | 'zoo'
  | 'state-park'
  | 'sanibel'
  | 'dog-beach';

export const PARKING_NOTES: Record<ParkingNoteId, { text: string; mapQuery?: string }> = {
  fifth: {
    text: 'Free city garages on 8th Street South, at 4th and at 6th Avenue South.',
    mapQuery: '400 8th Street South, Naples, FL 34102',
  },
  third: {
    text: 'Look for street parking and the public lots around Third Street South. They fill early in season and on market Saturdays.',
    mapQuery: 'parking near Third Street South, Naples, FL',
  },
  design: {
    text: 'Free city garage on 1st Avenue South, across from Gulfshore Playhouse.',
    mapQuery: '100 Goodlette-Frank Road South, Naples, FL 34102',
  },
  dock: {
    text: 'Free at the City Dock unless a sign says otherwise. Overflow lot at 8th Street South and Broad Avenue South.',
    mapQuery: '8th Street South and Broad Avenue South, Naples, FL 34102',
  },
  waterside: { text: 'Plenty of self-parking, and a free valet at the main entrance.' },
  artis: { text: 'Park on campus or on levels 3 to 5 of the Waterside Shops garage. A free cart runs from the garage on show nights.' },
  garden: { text: 'Free, but limited during festivals and evening events, so come early.' },
  zoo: { text: 'Free parking at the zoo.' },
  'state-park': { text: 'Parking is included in the state park entrance, $5 per car.' },
  sanibel: { text: 'City beach lots cost $5 an hour, paid with your phone.' },
  'dog-beach': { text: 'Free parking.' },
};

/** Guide place ids by note, or by a lot on the Parking screen (parking.ts). */
const BY_NOTE: Record<ParkingNoteId, string[]> = {
  fifth: [
    'fifth-ave', 'osteria-tulia', 'art-fairs', 'naples-players', 'shop-fifth', 'ocean-prime', 'trulucks', 'the-cafe-fifth',
    'kilwins', 'gelato-co', 'cesibon', 'provident', 'lacquaniti', 'limon-rooftop', 'vine-room', 'london-club', 'spa-on-fifth',
    'national-art-fair', 'food-tour', 'cambier-park', 'sails', 'seventh-south', 'nye-naples', 'fourth-of-july',
  ],
  third: [
    'third-street', 'shop-third', 'campiello', 'sea-salt', 'barbatella', 'janes-cafe', 'tommy-bahama', 'marissa-collections',
    'john-craig', 'christmas-third', 'third-street-market', 'palm-cottage',
  ],
  design: ['design-district', 'gulfshore-playhouse'],
  dock: ['bayfront', 'the-dock', 'boathouse', 'sunset-sail', 'water-shuttle'],
  waterside: ['waterside', 'saks', 'louis-vuitton', 'gucci', 'tiffany', 'van-cleef', 'waterside-watches', 'ferragamo'],
  artis: ['artis-naples', 'baker'],
  garden: ['botanical-garden', 'childrens-garden', 'night-lights'],
  zoo: ['zoo', 'zoo-kids'],
  'state-park': ['collier-seminole', 'koreshan'],
  sanibel: ['sanibel'],
  'dog-beach': ['dog-beach'],
};

const BY_LOT: Record<string, string[]> = {
  lowdermilk: ['lowdermilk'],
  vanderbilt: ['vanderbilt'],
  'clam-pass': ['clam-pass', 'rhodes-end'],
  'delnor-wiggins': ['delnor-wiggins', 'wiggins-pass'],
  barefoot: ['barefoot'],
  tigertail: ['marco-tigertail'],
  'beach-ends-south': ['sunset-ends'],
};

const flip = <T extends string>(groups: Record<T, string[]>) =>
  Object.fromEntries((Object.entries(groups) as [T, string[]][]).flatMap(([k, ids]) => ids.map((id) => [id, k]))) as Record<
    string,
    T | undefined
  >;

export const NOTE_OF = flip(BY_NOTE);
export const LOT_OF = flip(BY_LOT);

/** Boat-only places, and listings that are not one address, get no parking line. */
export const NO_PARKING_INFO = new Set([
  'keewaydin', 'keewaydin-backwater', 'offshore-reefs', 'arte-viva', 'sizzle', 'winter-wine', 'naples-trolley',
]);
