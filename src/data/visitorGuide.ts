// Naples Visitor Guide content (the paid "Visiting Naples" section).
//
// STARTER LIST, researched December 2026. Check before launch: hours,
// prices and openings change. "Loved by Locals" picks will be replaced by
// the answers from the Neighbors groups vote.

export type GuideSectionId =
  | 'beaches'
  | 'on-water'
  | 'must-see'
  | 'arts'
  | 'fine-dining'
  | 'locals'
  | 'shopping'
  | 'day-trips'
  | 'fishing'
  | 'rainy-day';

export interface GuideSection {
  id: GuideSectionId;
  title: string;
  subtitle: string;
  icon: string; // Ionicons name
}

export interface GuidePlace {
  id: string;
  section: GuideSectionId;
  name: string;
  area: string;
  blurb: string;
  /** The insider tip that makes the guide worth paying for */
  tip: string;
  /** Google Maps search text */
  mapQuery: string;
  website?: string;
  price?: '$' | '$$' | '$$$' | '$$$$';
  badge?: string; // e.g. "Michelin Guide 2026"
}

export const GUIDE_SECTIONS: GuideSection[] = [
  { id: 'beaches', title: 'Beaches & Sunsets', subtitle: 'Pick the right beach and catch the sunset', icon: 'sunny-outline' },
  { id: 'on-water', title: 'On the Water', subtitle: 'Dolphins, shelling, sunset sails and manatees', icon: 'water-outline' },
  { id: 'must-see', title: 'Must-See Naples', subtitle: 'The classics, with a local twist', icon: 'camera-outline' },
  { id: 'arts', title: 'Arts & Culture', subtitle: 'Music, theater, galleries and art fairs', icon: 'color-palette-outline' },
  { id: 'fine-dining', title: 'Fine Dining', subtitle: 'For the big night out', icon: 'wine-outline' },
  { id: 'locals', title: 'Loved by Locals', subtitle: 'Where our Neighbors groups actually go', icon: 'heart-outline' },
  { id: 'shopping', title: 'High-End Shopping', subtitle: 'Luxury brands, boutiques and waterfront strolls', icon: 'bag-handle-outline' },
  { id: 'day-trips', title: 'Day Trips', subtitle: 'Everglades, Sanibel, Fort Myers and wild Florida', icon: 'boat-outline' },
  { id: 'fishing', title: 'Fishing', subtitle: 'Local fish, where to find them and the rules', icon: 'fish-outline' },
  { id: 'rainy-day', title: 'Rainy Day', subtitle: 'Art, cars and shopping under a roof', icon: 'umbrella-outline' },
];

export const GUIDE_PLACES: GuidePlace[] = [
  // Beaches & Sunsets
  {
    id: 'lowdermilk',
    section: 'beaches',
    name: 'Lowdermilk Park',
    area: 'Old Naples',
    blurb: 'Easy family beach with picnic pavilions, volleyball, a playground and a concession stand.',
    tip: 'Arrive before 10 in season. Metered parking fills fast on winter weekends.',
    mapQuery: 'Lowdermilk Park Naples FL',
  },
  {
    id: 'vanderbilt',
    section: 'beaches',
    name: 'Vanderbilt Beach',
    area: 'North Naples',
    blurb: 'Wide, soft sand lined with resorts, and one of the most popular sunset beaches in town.',
    tip: 'Park in the county garage on Vanderbilt Beach Rd, then grab a sunset drink at a beachfront resort bar.',
    mapQuery: 'Vanderbilt Beach Naples FL',
  },
  {
    id: 'clam-pass',
    section: 'beaches',
    name: 'Clam Pass Park',
    area: 'Pelican Bay',
    blurb: 'A three-quarter-mile boardwalk through mangroves to a quiet beach. A tram also runs the boardwalk.',
    tip: 'Walk the boardwalk slowly and look down: you can often spot crabs, wading birds and the odd manatee.',
    mapQuery: 'Clam Pass Park Naples FL',
  },
  {
    id: 'delnor-wiggins',
    section: 'beaches',
    name: 'Delnor-Wiggins Pass State Park',
    area: 'North Naples',
    blurb: 'A state park beach with natural dunes, shade, showers and picnic tables.',
    tip: 'Small entry fee per car. Walk north to the pass for shelling and dolphin sightings.',
    mapQuery: 'Delnor-Wiggins Pass State Park',
    website: 'https://www.floridastateparks.org/parks-and-trails/delnor-wiggins-pass-state-park',
  },
  {
    id: 'barefoot',
    section: 'beaches',
    name: 'Barefoot Beach Preserve',
    area: 'Bonita Springs',
    blurb: 'Undeveloped barrier-island beach: no high-rises, just sea oats, gopher tortoises and shells.',
    tip: 'The drive in goes through a gated community. Tell the guard you are going to the county park.',
    mapQuery: 'Barefoot Beach Preserve County Park',
  },
  {
    id: 'sunset-ends',
    section: 'beaches',
    name: 'Old Naples beach ends',
    area: 'Old Naples',
    blurb: 'Every avenue west of Gulf Shore Blvd ends at a small public beach access. Locals pick one and walk down at sunset.',
    tip: 'The Naples Pier is being rebuilt and is expected to reopen around mid-2027. The beach beside it is still a great sunset spot.',
    mapQuery: 'Naples Beach 12th Ave S Naples FL',
  },

  // Must-See Naples
  {
    id: 'fifth-ave',
    section: 'must-see',
    name: 'Fifth Avenue South',
    area: 'Downtown',
    blurb: 'Naples\u2019 main street: boutiques, galleries, sidewalk cafes and people-watching.',
    tip: 'Go after dinner, when the street is lit up and lively. Use the city parking garages a block off the avenue.',
    mapQuery: 'Fifth Avenue South Naples FL',
  },
  {
    id: 'third-street',
    section: 'must-see',
    name: 'Third Street South',
    area: 'Old Naples',
    blurb: 'Historic district of shops, galleries and restaurants in old beach cottages, two blocks from the Gulf.',
    tip: 'The Saturday morning farmers market is a local ritual. Get there early for coffee and pastries.',
    mapQuery: 'Third Street South Naples FL',
  },
  {
    id: 'botanical-garden',
    section: 'must-see',
    name: 'Naples Botanical Garden',
    area: 'East Naples',
    blurb: '170 acres of tropical gardens from Florida, the Caribbean, Asia and beyond.',
    tip: 'Mornings are coolest and best for birds. Plan at least 2 to 3 hours.',
    mapQuery: 'Naples Botanical Garden',
    website: 'https://www.naplesgarden.org',
  },
  {
    id: 'zoo',
    section: 'must-see',
    name: 'Naples Zoo at Caribbean Gardens',
    area: 'Central Naples',
    blurb: 'A zoo set in a historic tropical garden, with a boat ride past primate islands.',
    tip: 'Catch the boat ride early before lines build, then the keeper talks through the day.',
    mapQuery: 'Naples Zoo Goodlette Frank Rd',
    website: 'https://www.napleszoo.org',
  },
  {
    id: 'tin-city',
    section: 'must-see',
    name: 'Tin City',
    area: 'Downtown',
    blurb: 'Old waterfront fish-processing sheds turned into shops and restaurants on Naples Bay.',
    tip: 'This is where many dolphin, sunset and Everglades boat trips leave from. Book one and shop before boarding.',
    mapQuery: 'Tin City Naples FL',
  },
  {
    id: 'bayfront',
    section: 'must-see',
    name: 'Crayton Cove and the Naples City Dock',
    area: 'Old Naples',
    blurb: 'Tiny harbor where fishing charters come in, with waterfront dining a few steps away.',
    tip: 'Walk the dock in the afternoon when charter boats return and clean the day\u2019s catch.',
    mapQuery: 'Naples City Dock',
  },

  // Fine Dining
  {
    id: 'bicyclette',
    section: 'fine-dining',
    name: 'Bicyclette Cookshop',
    area: 'North Naples',
    blurb: 'Chef-driven new American cooking with playful twists.',
    tip: 'One of the first two Naples restaurants in the Michelin Guide. Reserve well ahead in season.',
    mapQuery: 'Bicyclette Cookshop 819 Vanderbilt Beach Rd Naples',
    price: '$$$',
    badge: 'Michelin Guide 2026',
  },
  {
    id: 'tong-yin',
    section: 'fine-dining',
    name: 'Tong Yin',
    area: 'Central Naples',
    blurb: 'Thai cooking with Southeast Asian influences, hidden in a Tamiami Trail shopping center.',
    tip: 'Order the khao soi. Michelin-listed, but still relaxed.',
    mapQuery: 'Tong Yin Naples FL',
    price: '$$$',
    badge: 'Michelin Guide 2026',
  },
  {
    id: 'osteria-tulia',
    section: 'fine-dining',
    name: 'Osteria Tulia',
    area: 'Downtown',
    blurb: 'Rustic Italian on Fifth Avenue with handmade pasta and wood-charred octopus.',
    tip: 'Sit at the bar if you couldn\u2019t book a table.',
    mapQuery: 'Osteria Tulia Naples',
    price: '$$$',
  },
  {
    id: 'campiello',
    section: 'fine-dining',
    name: 'Campiello',
    area: 'Old Naples',
    blurb: 'Wood-fired Tuscan cooking in the historic Mercantile Building on Third Street South.',
    tip: 'Ask for the courtyard. It\u2019s the classic Naples date night.',
    mapQuery: 'Campiello Naples',
    price: '$$$',
  },
  {
    id: 'bleu-provence',
    section: 'fine-dining',
    name: 'Bleu Provence',
    area: 'Downtown',
    blurb: 'French bistro serving Proven\u00e7al dishes since 1999, with a huge wine list.',
    tip: 'Ask for a recommendation from the wine list. It\u2019s one of the deepest in town.',
    mapQuery: 'Bleu Provence Naples',
    price: '$$$$',
  },
  {
    id: 'tigress',
    section: 'fine-dining',
    name: 'Tigress',
    area: 'North Naples',
    blurb: 'Cantonese chophouse on the top floor of The Perry Hotel, overlooking the river.',
    tip: 'Go at sunset for the view from the rooftop bar.',
    mapQuery: 'Tigress Perry Hotel Naples',
    price: '$$$$',
  },

  // Loved by Locals (starter picks until the group vote comes in)
  {
    id: 'the-dock',
    section: 'locals',
    name: 'The Dock at Crayton Cove',
    area: 'Old Naples',
    blurb: 'Open-air seafood on Naples Bay since 1976.',
    tip: 'Walk-in only, so go early. Locals order the grouper.',
    mapQuery: 'The Dock at Crayton Cove',
    price: '$$',
  },
  {
    id: 'kellys',
    section: 'locals',
    name: 'Kelly\u2019s Fish House Dining Room',
    area: 'Downtown',
    blurb: 'Old-Florida seafood house on the water, open since the 1950s.',
    tip: 'It\u2019s the oldest restaurant still running in Naples. Ask for a window table over the river.',
    mapQuery: 'Kellys Fish House Naples',
    price: '$$',
  },
  {
    id: 'pastrami-dans',
    section: 'locals',
    name: 'Pastrami Dan\u2019s',
    area: 'Central Naples',
    blurb: 'Family-run deli since 1975, with pastrami from the same Bronx butcher since day one.',
    tip: 'It gets busy at lunch. Worth the wait.',
    mapQuery: 'Pastrami Dans Naples',
    price: '$',
  },
  {
    id: 'real-macaw',
    section: 'locals',
    name: 'The Real Macaw',
    area: 'Bayshore Arts District',
    blurb: 'Key West-style island food and live music.',
    tip: 'Pair it with a walk around the Bayshore murals and Botanical Garden nearby.',
    mapQuery: 'The Real Macaw Bayshore Dr Naples',
    price: '$$',
  },
  {
    id: 'riverwalk',
    section: 'locals',
    name: 'Riverwalk at Tin City',
    area: 'Downtown',
    blurb: 'Waterfront seafood on the Gordon River since 1974.',
    tip: 'Great before or after a boat tour from Tin City.',
    mapQuery: 'Riverwalk at Tin City Naples',
    price: '$$',
  },
  {
    id: 'em-ons',
    section: 'locals',
    name: 'Em-On\u2019s Thai Cafe',
    area: 'North Naples',
    blurb: 'Small, affordable and authentic Thai.',
    tip: 'Locals swear by the pad see ew.',
    mapQuery: 'Em-Ons Thai Cafe Immokalee Rd Naples',
    price: '$',
  },

  // Day Trips
  {
    id: 'everglades-airboat',
    section: 'day-trips',
    name: 'Everglades airboat ride',
    area: 'Everglades City (about 45 min)',
    blurb: 'Skim the Ten Thousand Islands and sawgrass looking for alligators, dolphins and birds.',
    tip: 'Half-day tours that leave from Tin City save you the drive. Book ahead in February and March.',
    mapQuery: 'Everglades City airboat tours',
  },
  {
    id: 'corkscrew',
    section: 'day-trips',
    name: 'Corkscrew Swamp Sanctuary',
    area: 'East of Naples (about 40 min)',
    blurb: 'A 2.25-mile boardwalk through old-growth bald cypress, run by Audubon.',
    tip: 'Go early morning for birds and fewer people. Bring binoculars.',
    mapQuery: 'Corkscrew Swamp Sanctuary',
    website: 'https://corkscrew.audubon.org',
  },
  {
    id: 'keewaydin',
    section: 'day-trips',
    name: 'Keewaydin Island',
    area: 'South of Naples, by boat only',
    blurb: 'Eight miles of undeveloped beach reachable only by water. A local weekend favorite.',
    tip: 'No cars and no stores, so take a water shuttle from Naples and bring everything you need.',
    mapQuery: 'Keewaydin Island',
  },
  {
    id: 'marco-tigertail',
    section: 'day-trips',
    name: 'Marco Island and Tigertail Beach',
    area: 'Marco Island (about 30 min)',
    blurb: 'Shelling, a tidal lagoon and wide sandbars on Marco\u2019s quieter side.',
    tip: 'Wade across the lagoon at low tide to reach Sand Dollar Spit.',
    mapQuery: 'Tigertail Beach Marco Island',
  },
  {
    id: 'rookery-bay',
    section: 'day-trips',
    name: 'Rookery Bay Environmental Learning Center',
    area: 'Between Naples and Marco',
    blurb: 'Hands-on nature center about the mangrove estuary, with kayak and boat tours.',
    tip: 'Good for families with kids, and a nice stop on the way to Marco.',
    mapQuery: 'Rookery Bay Environmental Learning Center',
  },

  // Day Trips: wider region
  {
    id: 'sanibel',
    section: 'day-trips',
    name: 'Sanibel Island',
    area: 'Lee County (about 1 hr)',
    blurb: 'World-famous shelling beaches, bike paths and the historic Sanibel Lighthouse.',
    tip: 'Do the \u201cSanibel stoop\u201d at low tide, right after a storm, for the best shells. Taking live shells is illegal.',
    mapQuery: 'Sanibel Lighthouse Beach Park',
  },
  {
    id: 'ding-darling',
    section: 'day-trips',
    name: 'J.N. \u201cDing\u201d Darling National Wildlife Refuge',
    area: 'Sanibel Island',
    blurb: 'Mangrove refuge with a scenic drive famous for roseate spoonbills and wading birds.',
    tip: 'Go at low tide when birds feed on the flats. Wildlife Drive is closed on Fridays.',
    mapQuery: 'JN Ding Darling National Wildlife Refuge',
    website: 'https://www.fws.gov/refuge/jn-ding-darling',
  },
  {
    id: 'edison-ford',
    section: 'day-trips',
    name: 'Edison and Ford Winter Estates',
    area: 'Fort Myers (about 50 min)',
    blurb: 'The riverfront winter homes, gardens and lab of Thomas Edison and Henry Ford.',
    tip: 'Pair it with lunch in the downtown Fort Myers River District.',
    mapQuery: 'Edison and Ford Winter Estates',
    website: 'https://www.edisonfordwinterestates.org',
  },
  {
    id: 'koreshan',
    section: 'day-trips',
    name: 'Koreshan State Park',
    area: 'Estero (about 30 min)',
    blurb: 'The preserved settlement of a 1890s utopian community, on the Estero River.',
    tip: 'Rent a canoe and paddle the river after touring the old buildings.',
    mapQuery: 'Koreshan State Park',
  },
  {
    id: 'big-cypress',
    section: 'day-trips',
    name: 'Big Cypress National Preserve',
    area: 'Along US-41 east (about 1 hr)',
    blurb: 'Vast cypress swamp on the Tamiami Trail, with boardwalks, scenic loop roads and plenty of alligators.',
    tip: 'Stop at the Kirby Storter boardwalk and the Oasis visitor center to see gators right below you.',
    mapQuery: 'Big Cypress National Preserve Oasis Visitor Center',
  },
  {
    id: 'seminole-casino',
    section: 'day-trips',
    name: 'Seminole Casino Hotel Immokalee',
    area: 'Immokalee (about 45 min)',
    blurb: 'Slots, table games, dining and live entertainment, run by the Seminole Tribe of Florida.',
    tip: 'Must be 21 or older. Combine with a drive through farm country and the Immokalee Pioneer Museum.',
    mapQuery: 'Seminole Casino Hotel Immokalee',
  },

  // Rainy Day
  // Fishing spots. The fish themselves are in src/data/fishing.ts.
  {
    id: 'gordon-pass',
    section: 'fishing',
    name: 'Gordon Pass jetties',
    area: 'South end of Naples Beach',
    blurb: 'The rock jetties where Naples Bay meets the Gulf hold snook, redfish, snapper, jacks and sharks.',
    tip: 'Fish a moving tide, either way. It is a long walk down the beach from the nearest parking, so pack light.',
    mapQuery: 'Gordon Pass Naples FL',
  },
  {
    id: 'keewaydin-backwater',
    section: 'fishing',
    name: 'Keewaydin and Rookery Bay backwater',
    area: 'South of Naples, by boat or kayak',
    blurb: 'Mangrove shorelines and oyster bars behind Keewaydin Island, full of snook, redfish and spotted seatrout.',
    tip: 'Cast tight to the mangrove roots on a falling tide. A local guide can pole you onto fish you would never find alone.',
    mapQuery: 'Rookery Bay National Estuarine Research Reserve',
  },
  {
    id: 'wiggins-pass',
    section: 'fishing',
    name: 'Wiggins Pass',
    area: 'North Naples, at Delnor-Wiggins Pass State Park',
    blurb: 'A busy pass with snook along the beach in summer and pompano, whiting and sheepshead in the cooler months.',
    tip: 'Walk the beach toward the pass early in the morning and look for snook cruising in the trough right at your feet.',
    mapQuery: 'Wiggins Pass Naples FL',
  },
  {
    id: 'ten-thousand-islands-fishing',
    section: 'fishing',
    name: 'Ten Thousand Islands',
    area: 'Everglades City and Chokoloskee (about 45 min)',
    blurb: 'Hundreds of mangrove islands where the Everglades meet the Gulf. Snook, redfish, tarpon and trout, with hardly another boat in sight.',
    tip: 'Do not try it on your own the first time. The channels all look alike, and the old smugglers learned them over a lifetime. Hire a guide.',
    mapQuery: 'Chokoloskee Island FL',
  },
  {
    id: 'offshore-reefs',
    section: 'fishing',
    name: 'Offshore reefs and wrecks',
    area: '10 to 30 miles out in the Gulf',
    blurb: 'Artificial reefs, wrecks and ledges hold grouper, snapper, kingfish, cobia and permit.',
    tip: 'Book a half-day or full-day charter. Seas are calmest in the morning, and many grouper seasons are limited, so ask the captain what you can keep.',
    mapQuery: 'Naples FL fishing charters',
  },
  // On the Water
  {
    id: 'keewaydin-shelling',
    section: 'on-water',
    name: 'Shelling cruise to Keewaydin Island',
    area: 'Leaves from Tin City or the Naples City Dock',
    blurb: 'A boat ride down Naples Bay, usually with dolphins alongside, to an island beach with no roads and no buildings. You get a couple of hours to hunt for shells.',
    tip: 'Shelling is best in the morning at low tide, especially after a winter cold front. Bring a mesh bag and leave live shells where you find them.',
    mapQuery: 'Tin City Naples FL',
  },
  {
    id: 'sunset-sail',
    section: 'on-water',
    name: 'Sunset sail on Sweet Liberty',
    area: 'Naples City Dock',
    blurb: 'A 53-foot sailing catamaran that sails out into the Gulf every evening for the sunset. It also runs a morning shelling trip and an afternoon nature cruise.',
    tip: 'In season, book a day or two ahead. Grab a spot on the front nets for the best view.',
    mapQuery: 'Sweet Liberty Naples City Dock',
  },
  {
    id: 'naples-princess',
    section: 'on-water',
    name: 'Naples Princess dinner cruise',
    area: 'Naples Bay',
    blurb: 'A relaxed sightseeing, lunch or sunset dinner cruise along Naples Bay, past waterfront mansions.',
    tip: 'Good for grandparents and anyone who wants a smooth ride. Watch the wake for dolphins.',
    mapQuery: 'Naples Princess Cruises',
  },
  {
    id: 'dolphin-explorer',
    section: 'on-water',
    name: 'Dolphin Explorer',
    area: 'Marco Island (about 30 min)',
    blurb: 'An eco-cruise where you help the 10,000 Islands Dolphin Project spot and identify wild bottlenose dolphins by the shape of their fins.',
    tip: 'A great pick for kids, who get to feel like real researchers. Combine it with lunch on Marco.',
    mapQuery: 'Dolphin Explorer Marco Island',
  },
  {
    id: 'manatees',
    section: 'on-water',
    name: 'Manatee watching at Port of the Islands',
    area: 'Off US-41, about 30 min southeast',
    blurb: 'In cooler months, manatees gather in the calm, warmer water of this marina basin. Small boat tours go out to find them.',
    tip: 'Best from about November to March, on the coldest mornings. Go slow and keep your hands to yourself: manatees are protected.',
    mapQuery: 'Port of the Islands Marina',
  },
  {
    id: 'paddle-mangroves',
    section: 'on-water',
    name: 'Paddle the mangroves',
    area: 'Collier-Seminole State Park and Rookery Bay',
    blurb: 'Glide by kayak or canoe through mangrove tunnels where you might see herons, mullet jumping and the odd alligator.',
    tip: 'Go early before the wind picks up. At Collier-Seminole you can also see the Bay City Walking Dredge from the history section.',
    mapQuery: 'Collier-Seminole State Park',
  },
  // Arts & Culture
  {
    id: 'artis-naples',
    section: 'arts',
    name: 'Artis\u2014Naples',
    area: 'North Naples, near Pelican Bay',
    blurb: 'Home of the Naples Philharmonic, Hayes Hall and The Baker Museum. Concerts, Broadway tours, jazz and visiting stars all season.',
    tip: 'The season runs roughly October to May and the big shows sell out, so check the calendar before your trip.',
    mapQuery: 'Artis Naples',
    website: 'https://artisnaples.org',
  },
  {
    id: 'art-district',
    section: 'arts',
    name: 'Naples Art District',
    area: 'Shirley Street, North Naples',
    blurb: 'More than 100 working artists in warehouse studios and galleries, off the tourist path. You can watch them paint, blow glass and sculpt.',
    tip: 'Open Studios are free on Thursdays and Saturdays, 1 to 5 pm. Pick up a studio map at 5450 Shirley Street.',
    mapQuery: '5450 Shirley Street Naples FL',
  },
  {
    id: 'gulfshore-playhouse',
    section: 'arts',
    name: 'Gulfshore Playhouse',
    area: 'Downtown, 1st Ave S at Goodlette-Frank Rd',
    blurb: 'Professional theater in a brand-new home, the Baker Theater and Education Center, opened in late 2024 with a 368-seat main stage and a rooftop terrace.',
    tip: 'Arrive early and have a drink on the rooftop terrace before the curtain.',
    mapQuery: 'Gulfshore Playhouse Baker Theater Naples',
  },
  {
    id: 'naples-players',
    section: 'arts',
    name: 'The Naples Players',
    area: 'Sugden Community Theatre, Fifth Ave S',
    blurb: 'Naples\u2019 much-loved community theater, with musicals and plays in a freshly renovated theater right on Fifth Avenue.',
    tip: 'Make a night of it: dinner on Fifth, then the show a few steps away.',
    mapQuery: 'Sugden Community Theatre Naples',
  },
  {
    id: 'art-fairs',
    section: 'arts',
    name: 'Naples Art Institute and the art fairs',
    area: 'Cambier Park, downtown',
    blurb: 'The Naples Art Institute runs exhibitions and the big outdoor art fairs in Cambier Park. The Naples National Art Fair is February 19 to 21, 2027.',
    tip: 'Fair days are busy downtown. Park in a garage early and walk over.',
    mapQuery: 'Naples Art Institute 585 Park Street',
  },
  {
    id: 'design-district',
    section: 'arts',
    name: 'Naples Design District',
    area: 'Just north of Fifth Avenue',
    blurb: 'A walkable neighborhood of galleries, interior design showrooms, coffee and small restaurants.',
    tip: 'Pair it with Gulfshore Playhouse, which sits at the edge of the district.',
    mapQuery: 'Naples Design District',
  },
  // High-End Shopping (Waterside Shops is further down)
  {
    id: 'fifth-third-boutiques',
    section: 'shopping',
    name: 'Fifth Avenue and Third Street boutiques',
    area: 'Old Naples',
    blurb: 'Fine jewelers like Provident Jewelers on Fifth, and designer boutiques like Marissa Collections and John Craig Clothier on Third Street, two blocks from the beach.',
    tip: 'Shop in the afternoon, then walk to the beach for sunset. Third Street has a farmers market on Saturday mornings.',
    mapQuery: 'Third Street South Naples FL',
  },
  {
    id: 'venetian-village',
    section: 'shopping',
    name: 'The Village Shops on Venetian Bay',
    area: 'Park Shore, on the water',
    blurb: 'Boutiques, jewelers and waterfront restaurants along a pretty bay, with a Mediterranean feel.',
    tip: 'Time a late lunch on the water, then stroll the shops. Park Shore beach is a few minutes away.',
    mapQuery: 'Village Shops on Venetian Bay',
  },
  {
    id: 'mercato',
    section: 'shopping',
    name: 'Mercato',
    area: 'North Naples, off US-41',
    blurb: 'Brand-name shops by day and Naples\u2019 liveliest nightlife after dark, with restaurants, bars and the Silverspot Cinema.',
    tip: 'Best on a weekend evening, when the restaurants and patios fill up.',
    mapQuery: 'Mercato Naples FL',
  },
  {
    id: 'depot-museum',
    section: 'rainy-day',
    name: 'Naples Depot Museum',
    area: 'Downtown, 1051 Fifth Ave S',
    blurb: 'The 1927 train station where the railroad first reached Naples, now a small history museum.',
    tip: 'Read the history section first. It makes a quick, easy stop downtown.',
    mapQuery: 'Naples Depot Museum 1051 5th Ave S',
  },
  {
    id: 'baker',
    section: 'rainy-day',
    name: 'The Baker Museum (Artis\u2014Naples)',
    area: 'North Naples',
    blurb: 'Naples\u2019 art museum, renovated and open year-round.',
    tip: 'Check the Artis\u2014Naples calendar. The Naples Philharmonic plays next door.',
    mapQuery: 'The Baker Museum Naples',
    website: 'https://artisnaples.org',
  },
  {
    id: 'revs',
    section: 'rainy-day',
    name: 'Revs Institute',
    area: 'Central Naples',
    blurb: 'A world-class collection of historic race and sports cars.',
    tip: 'Visits are by timed ticket. Book online before you go.',
    mapQuery: 'Revs Institute Naples',
    website: 'https://www.revsinstitute.org',
  },
  {
    id: 'waterside',
    section: 'shopping',
    name: 'Waterside Shops',
    area: 'Pelican Bay, North Naples',
    blurb: 'Naples\u2019 luxury address: Saks Fifth Avenue, Louis Vuitton, Gucci, Tiffany & Co. and more, set around lagoons and waterfalls.',
    tip: 'The walkways are covered, so it doubles as a rainy-day plan. Have lunch at one of the restaurants by the water.',
    mapQuery: 'Waterside Shops Naples',
  },
  {
    id: 'cmon',
    section: 'rainy-day',
    name: 'Golisano Children\u2019s Museum of Naples (C\u2019mon)',
    area: 'North Naples',
    blurb: 'Hands-on play museum for younger kids.',
    tip: 'Best for kids under 10. It sits inside North Collier Regional Park, so head outside if the rain stops.',
    mapQuery: 'Golisano Childrens Museum of Naples',
  },
];

/**
 * Paid listings from the website's database that appear inside a guide
 * section. Only businesses on a featured or sponsor plan are shown.
 * Category names must match the categories table exactly.
 */
export const SECTION_ADVERTISERS: Partial<Record<GuideSectionId, string[]>> = {
  fishing: ['Fishing charters'],
  'on-water': ['Boat and eco tours', 'Boat and water rentals'],
  'day-trips': ['Boat and eco tours', 'Fishing charters'],
  beaches: ['Boat and water rentals', 'Boat and eco tours'],
};
