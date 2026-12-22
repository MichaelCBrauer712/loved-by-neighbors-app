// Areas for the tappable map in the visitor guide. Boundaries follow the
// way locals and the visitor bureau split the county: Bonita, North,
// Midtown, Downtown and East Naples, then Marco, the Everglades, inland
// Collier and Lee County to the north.

export type ZoneId = 'lee' | 'bonita' | 'north' | 'midtown' | 'downtown' | 'east' | 'marco' | 'everglades' | 'inland';

export interface Zone {
  id: ZoneId;
  name: string;
  nameDe: string;
  sub: string;
  subDe: string;
  /** SVG polygon points in the map's 300 x 460 view box */
  points: string;
  /** Label position */
  label: [number, number];
}

export const ZONES: Zone[] = [
  {
    id: 'lee',
    name: 'Fort Myers, Sanibel & Estero',
    nameDe: 'Fort Myers, Sanibel & Estero',
    sub: 'Islands, beaches and the Edison and Ford estates, 30 to 60 minutes north',
    subDe: 'Inseln, Strände und die Edison-und-Ford-Anwesen, 30 bis 60 Minuten nördlich',
    points: '80,0 300,0 300,70 90,70 84,40',
    label: [190, 36],
  },
  {
    id: 'bonita',
    name: 'Bonita Springs',
    nameDe: 'Bonita Springs',
    sub: 'Quiet beaches, Wonder Gardens and the flea market',
    subDe: 'Ruhige Strände, Wonder Gardens und der Flohmarkt',
    points: '90,70 220,70 220,120 98,120',
    label: [158, 96],
  },
  {
    id: 'north',
    name: 'North Naples',
    nameDe: 'North Naples',
    sub: 'Vanderbilt Beach, Mercato, the Ritz-Carlton and Artis\u2014Naples',
    subDe: 'Vanderbilt Beach, Mercato, das Ritz-Carlton und Artis\u2014Naples',
    points: '98,120 220,120 220,190 106,190',
    label: [162, 156],
  },
  {
    id: 'midtown',
    name: 'Midtown',
    nameDe: 'Midtown',
    sub: 'Park Shore, Waterside Shops, Clam Pass and the zoo',
    subDe: 'Park Shore, Waterside Shops, Clam Pass und der Zoo',
    points: '106,190 220,190 220,245 110,245',
    label: [164, 218],
  },
  {
    id: 'downtown',
    name: 'Downtown',
    nameDe: 'Downtown',
    sub: 'Old Naples, Fifth Avenue, Third Street, the pier and Tin City',
    subDe: 'Old Naples, Fifth Avenue, Third Street, der Pier und Tin City',
    points: '110,245 152,245 152,302 116,302',
    label: [132, 274],
  },
  {
    id: 'east',
    name: 'East Naples',
    nameDe: 'East Naples',
    sub: 'Bayshore, the Botanical Garden, golf and pickleball',
    subDe: 'Bayshore, der Botanische Garten, Golf und Pickleball',
    points: '152,245 220,245 220,330 152,346 128,322 116,302 152,302',
    label: [186, 290],
  },
  {
    id: 'marco',
    name: 'Marco Island & Keewaydin',
    nameDe: 'Marco Island & Keewaydin',
    sub: 'Island beaches, Goodland, Rookery Bay and dolphin tours',
    subDe: 'Inselstrände, Goodland, Rookery Bay und Delfintouren',
    points: '118,330 152,346 164,388 128,400 102,372',
    label: [134, 368],
  },
  {
    id: 'everglades',
    name: 'Everglades',
    nameDe: 'Everglades',
    sub: 'Everglades City, Chokoloskee, Big Cypress and the Ten Thousand Islands',
    subDe: 'Everglades City, Chokoloskee, Big Cypress und die Ten Thousand Islands',
    points: '152,346 220,330 300,330 300,460 178,460 164,388',
    label: [234, 396],
  },
  {
    id: 'inland',
    name: 'Immokalee & Ave Maria',
    nameDe: 'Immokalee & Ave Maria',
    sub: 'Corkscrew Swamp, Lake Trafford, the pioneer museum and the casino',
    subDe: 'Corkscrew Swamp, Lake Trafford, das Pioniermuseum und das Casino',
    points: '220,70 300,70 300,330 220,330',
    label: [260, 200],
  },
];

const IDS: Record<ZoneId, string[]> = {
  lee: [
    'sanibel', 'ding-darling', 'edison-ford', 'koreshan', 'bubble-room', 'mucky-duck', 'green-flash', 'gramma-dots',
    'doc-fords', 'blue-giraffe', 'tutti-pazzi', 'over-easy', 'lazy-flamingo', 'shell-museum', 'causeway-beaches',
    'captiva-cruises', 'mound-house', 'imaginarium', 'everblades', 'red-sox-spring', 'twins-spring',
   'murder-mystery-train', 'pirate-cruise', 'fasttrax', 'escape-rooms', 'capt-jp', 'parasail-fmb'],
  bonita: ['barefoot', 'dog-beach', 'wonder-gardens', 'flamingo-flea', 'promenade-bonita', 'bonita-fairways'],
  north: [
    'vanderbilt', 'delnor-wiggins', 'bicyclette', 'tigress', 'em-ons', 'wiggins-pass', 'artis-naples', 'art-district',
    'mercato', 'gumbo-limbo', 'turtle-club', 'baleen', 'buzzs', 'bay-house', 'royal-scoop', 'sub-zero', 'tiburon',
    'laplaya-golf', 'blue-martini', 'burn-lounge', 'sun-n-fun', 'ritz-spa', 'spaterre', 'baker', 'cmon', 'clear-kayak',
    'sports-complex', 'great-wolf', 'ritz-grill', 'wine-food', 'pewter-mug', 'jacks-bait-shack', 'fc-naples', 'nn-country-club', 'dogtooth', 'south-street',
  ],
  midtown: [
    'clam-pass', 'zoo', 'tong-yin', 'pastrami-dans', 'venetian-village', 'm-waterfront', 'rhodes-end', 'saks',
    'louis-vuitton', 'gucci', 'tiffany', 'van-cleef', 'waterside-watches', 'william-phelps', 'pratts', 'ferragamo',
    'conservancy', 'zoo-kids', 'gordon-river-greenway', 'revs', 'waterside', 'freedom-park', 'coastland',
    'sanctuary-spa',
  ],
  downtown: [
    'lowdermilk', 'sunset-ends', 'fifth-ave', 'third-street', 'tin-city', 'bayfront', 'osteria-tulia', 'campiello',
    'bleu-provence', 'the-dock', 'kellys', 'riverwalk', 'gordon-pass', 'keewaydin-shelling', 'sunset-sail',
    'naples-princess', 'gulfshore-playhouse', 'naples-players', 'art-fairs', 'design-district', 'shop-fifth',
    'shop-third', 'boathouse', 'sea-salt', 'barbatella', 'ocean-prime', 'trulucks', 'janes-cafe', 'the-cafe-fifth',
    'ejs-bayfront', 'tommy-bahama', 'kilwins', 'gelato-co', 'cesibon', 'naples-bay-resort-rentals',
    'marissa-collections', 'john-craig', 'provident', 'lacquaniti', 'limon-rooftop', 'vine-room', 'london-club',
    'spa-on-fifth', 'national-art-fair', 'fourth-of-july', 'stone-crab-fest', 'christmas-third', 'depot-museum',
    'palm-cottage', 'water-shuttle', 'miss-naples', 'pure-florida', 'wheels-tours', 'food-tour',
    'third-street-market', 'cambier-park', 'baker-park', 'sails', 'nye-naples', 'ridgway',
   'naples-trolley', 'pinchers-tin-city'],
  east: [
    'botanical-garden', 'real-macaw', 'celebration-park', 'port-o-call', 'naples-outfitters', 'a-jaron', 'tpc-treviso',
    'lely', 'eagle-lakes', 'pickleball', 'rebeccas', 'childrens-garden', 'swamp-buggy', 'us-open-pickleball',
    'night-lights', 'coral-cay', 'spankys', 'seventh-south', 'cracklin-jacks', 'midnight-tavern',
  ],
  marco: [
    'keewaydin', 'marco-tigertail', 'rookery-bay', 'keewaydin-backwater', 'dolphin-explorer', 'little-bar',
    'rose-marina', 'dolphin-cove', 'gator-boat-rentals',
    'cjs-on-the-bay', 'jw-marco-spa', 'marco-art-fest', 'snook-inn', 'sale-e-pepe', 'quinns-marco', 'mangos-dockside',
    'leebe-fish', 'cafe-de-marco', 'dolphin-tiki', 'stans-idle-hour', 'marco-museum', 'marco-arts',
  ],
  everglades: [
    'everglades-airboat', 'big-cypress', 'ten-thousand-islands-fishing', 'manatees', 'paddle-mangroves',
    'seafood-fest', 'museum-everglades', 'smallwood-store', 'ten-thousand-islands-tour', 'ec-airboats',
    'rod-gun-club', 'camellia-street', 'city-seafood', 'havana-cafe', 'island-cafe-ec', 'grimms-stone-crab',
    'ochopee-post-office', 'collier-seminole', 'fakahatchee', 'triad-seafood',
   'captain-bobs', 'speedys-airboat', 'wootens'],
  inland: ['corkscrew', 'seminole-casino', 'immokalee-museum', 'lake-trafford', 'ave-maria'],
};

/** Which map area a guide place is in. Places that cover the whole county have none. */
export const ZONE_OF: Record<string, ZoneId> = Object.fromEntries(
  (Object.keys(IDS) as ZoneId[]).flatMap((z) => IDS[z].map((id) => [id, z])),
);
