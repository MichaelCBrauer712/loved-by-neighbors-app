// Ready-made days for the paid guide. Each step can point at a guide place
// (by id in visitorGuide.ts) so the visitor gets its map link.

export interface ItineraryStep {
  time: string;
  text: string;
  placeId?: string;
}

export interface Itinerary {
  id: string;
  title: string;
  icon: string; // Ionicons
  length: string;
  intro: string;
  steps: ItineraryStep[];
}

export const ITINERARIES: Itinerary[] = [
  {
    id: 'first-day',
    title: 'A perfect first day',
    icon: 'sunny-outline',
    length: 'One day in Old Naples',
    intro: 'Get your bearings, eat well, and end with the sunset everyone comes for.',
    steps: [
      { time: '8:00', text: 'Coffee and a pastry at the Saturday farmers market, or breakfast on Third Street any other day.', placeId: 'third-street-market' },
      { time: '9:00', text: 'A 90-minute bike, e-bike or trike tour past the pier, Old Naples and the Port Royal mansions.', placeId: 'wheels-tours' },
      { time: '11:00', text: 'See Naples\u2019 oldest house, then walk one block to the beach.', placeId: 'palm-cottage' },
      { time: '12:30', text: 'Lunch with a view of the boats on Naples Bay.', placeId: 'the-dock' },
      { time: '14:00', text: 'Beach time at Lowdermilk Park, or nap and come back later.', placeId: 'lowdermilk' },
      { time: '17:00', text: 'Walk Fifth Avenue South while the shops are still open.', placeId: 'fifth-ave' },
      { time: 'Sunset', text: 'Pick an avenue west of Gulf Shore Blvd and walk down to the beach for the sunset.', placeId: 'sunset-ends' },
      { time: '19:30', text: 'Dinner on Fifth or Third. Book ahead in season.', placeId: 'osteria-tulia' },
    ],
  },
  {
    id: 'romantic',
    title: 'A romantic weekend',
    icon: 'heart-outline',
    length: 'Two days',
    intro: 'Sunset sails, a spa morning and two dinners worth dressing up for.',
    steps: [
      { time: 'Day 1, afternoon', text: 'Check in, then a slow walk on the beach by the pier.', placeId: 'sunset-ends' },
      { time: 'Day 1, evening', text: 'Sunset sail on a catamaran from the City Dock.', placeId: 'sunset-sail' },
      { time: 'Day 1, dinner', text: 'A table at one of the Michelin-recognized restaurants.', placeId: 'bicyclette' },
      { time: 'Day 2, morning', text: 'A couples treatment at a resort spa.', placeId: 'ritz-spa' },
      { time: 'Day 2, lunch', text: 'Lunch with your toes almost in the sand.', placeId: 'gumbo-limbo' },
      { time: 'Day 2, afternoon', text: 'The Botanical Garden, at its best late in the day.', placeId: 'botanical-garden' },
      { time: 'Day 2, evening', text: 'Drinks on a rooftop, then a late dinner.', placeId: 'limon-rooftop' },
    ],
  },
  {
    id: 'family',
    title: 'A family day',
    icon: 'happy-outline',
    length: 'One day',
    intro: 'Animals in the morning, the beach after lunch, ice cream to finish.',
    steps: [
      { time: '9:00', text: 'Naples Zoo when it opens, before the heat. Do the boat ride past the monkey islands.', placeId: 'zoo-kids' },
      { time: '12:00', text: 'Lunch and a run around the splash pad at Baker Park.', placeId: 'baker-park' },
      { time: '14:00', text: 'Beach time with a playground next to the sand.', placeId: 'lowdermilk' },
      { time: '17:00', text: 'Ice cream on Fifth Avenue.', placeId: 'kilwins' },
      { time: '18:30', text: 'Mini golf once it cools down.', placeId: 'coral-cay' },
    ],
  },
  {
    id: 'rainy',
    title: 'A rainy day',
    icon: 'umbrella-outline',
    length: 'One day',
    intro: 'Florida rain rarely lasts all day, but here\u2019s how to fill it if it does.',
    steps: [
      { time: '10:00', text: 'Revs Institute for the cars, if it\u2019s a Tuesday, Thursday or Saturday (timed tickets).', placeId: 'revs' },
      { time: '10:00', text: 'With kids instead: the Golisano Children\u2019s Museum.', placeId: 'cmon' },
      { time: '12:30', text: 'A long lunch in town.', placeId: 'pastrami-dans' },
      { time: '14:00', text: 'The Baker Museum at Artis\u2014Naples.', placeId: 'baker' },
      { time: '16:00', text: 'Shopping under cover at Waterside Shops.', placeId: 'waterside' },
      { time: 'Evening', text: 'A show at Gulfshore Playhouse or TheatreZone.', placeId: 'gulfshore-playhouse' },
    ],
  },
  {
    id: 'three-days',
    title: '3 days in Naples',
    icon: 'calendar-outline',
    length: 'Three days',
    intro: 'Town, water and the wild Everglades, one day each.',
    steps: [
      { time: 'Day 1', text: 'Follow "A perfect first day" in Old Naples.', placeId: 'fifth-ave' },
      { time: 'Day 2, morning', text: 'Boat to Keewaydin Island for shelling and dolphins.', placeId: 'keewaydin-shelling' },
      { time: 'Day 2, afternoon', text: 'Lunch and a wander at Tin City.', placeId: 'tin-city' },
      { time: 'Day 2, evening', text: 'Sunset dinner on the water.', placeId: 'baleen' },
      { time: 'Day 3, morning', text: 'Drive the Tamiami Trail to Everglades City for an airboat ride.', placeId: 'ec-airboats' },
      { time: 'Day 3, lunch', text: 'Stone crab or grouper on the river.', placeId: 'city-seafood' },
      { time: 'Day 3, afternoon', text: 'The Smallwood Store on Chokoloskee, then the Big Cypress boardwalk on the way back.', placeId: 'smallwood-store' },
    ],
  },
  {
    id: 'nature',
    title: 'A nature day',
    icon: 'leaf-outline',
    length: 'One day, with a car',
    intro: 'Old-growth cypress, mangrove tunnels and alligators, all within an hour.',
    steps: [
      { time: '7:30', text: 'The Corkscrew Swamp boardwalk early, when the birds are busiest.', placeId: 'corkscrew' },
      { time: '11:00', text: 'Paddle a clear kayak through the mangroves near Wiggins Pass.', placeId: 'clear-kayak' },
      { time: '13:00', text: 'Lunch at the beach park.', placeId: 'delnor-wiggins' },
      { time: '15:00', text: 'The Conservancy\u2019s trails and electric boat ride.', placeId: 'conservancy' },
      { time: 'Sunset', text: 'End at Clam Pass, walking the mangrove boardwalk to the beach.', placeId: 'clam-pass' },
    ],
  },
  {
    // License facts: FWC, checked December 2026 (see FISHING_LICENSE in fishing.ts).
    id: 'fishing-day',
    title: 'A fishing day',
    icon: 'fish-outline',
    length: 'One day, with a car',
    intro: 'A morning on a charter boat, lunch by the water, an afternoon casting from the beach and a seafood dinner.',
    steps: [
      { time: '7:00', text: 'A half-day backwater charter, about four hours among the mangroves. The boat\u2019s license covers everyone on board, and the captain brings the gear.', placeId: 'keewaydin-backwater' },
      { time: '12:00', text: 'Lunch on the deck over Naples Bay and watch the boats come in.', placeId: 'pinchers-tin-city' },
      { time: '13:30', text: 'Fishing on your own needs a license for anyone 16 or older. A 3-day visitor license is $17, sold in person at the county tax collector or a store such as Walmart.' },
      { time: '15:00', text: 'Cast from the beach toward Wiggins Pass on the moving tide. Snook are catch and release from December through February.', placeId: 'wiggins-pass' },
      { time: '19:00', text: 'Dinner at the oldest seafood house in Naples, by the river.', placeId: 'kellys' },
    ],
  },
];
