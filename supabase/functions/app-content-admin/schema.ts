// What the private editing page can change: tables, columns, labels and rules.
// The page draws its forms from this, so a new field needs a deploy of this
// function but no new plugin upload. Nothing outside this list can be written.

export interface Field {
  /** Column name */
  name: string;
  label: string;
  /**
   * unsure: yes, no or "not sure" (null). pin: a spot on the map, stored in the
   * columns lat and lng and typed as "26.1419, -81.7914" or a Google Maps link.
   * photo: an uploaded picture, stored in the columns path, width and height.
   */
  type: 'text' | 'long' | 'select' | 'multi' | 'yesno' | 'unsure' | 'url' | 'date' | 'datetime' | 'number' | 'pin' | 'photo';
  /** Column with the German text. Adds a German box under the English one. */
  de?: string;
  help?: string;
  required?: boolean;
  /** The column can't be null: an empty box is stored as '' */
  emptyText?: boolean;
  /** The column can't be null: an empty box means right now (for datetime) */
  emptyNow?: boolean;
  /** Must be filled in when another field has this value */
  requiredIf?: { field: string; value: string };
  /** Refuse pages where people can pay. Google Play doesn't allow the app to send people to those. */
  noPay?: boolean;
  /** Only for the record, so the preview leaves it out */
  internal?: boolean;
  /** Chosen once, when the item is added */
  fixed?: boolean;
  /** Longest text, or largest number */
  max?: number;
  /** Shortest text, or smallest number */
  min?: number;
  /** Longest German text, when it differs */
  deMax?: number;
  /** Whole numbers only */
  whole?: boolean;
  /** Fixed choices, or the name of a list read from the database */
  options?: { value: string; label: string }[] | 'areas' | 'areaSlugs' | 'businesses' | 'itineraries' | 'places' | 'photoFor';
  /** The column holds a number, not text (for select) */
  numeric?: boolean;
  /** Value for a new item. 'today' becomes today's date. */
  initial?: string | boolean;
}

export interface ContentType {
  table: string;
  label: string;
  /** One item, as in "Add an event" */
  one: string;
  about: string;
  idType: 'int' | 'text';
  titleField: string;
  /** Columns shown under the title in the list */
  subFields: string[];
  /** Column that puts items under headings in the list */
  groupField?: string;
  order: string;
  /** Date columns, first one that is set wins: before today, the item is listed under Past */
  past?: string[];
  /** Column set when an item is removed. Without it, removing deletes the row and the history keeps a copy. */
  removedCol?: string;
  /** New items get the next number in this column, so they come last */
  sortCol?: string;
  /** Column that says the German is older than the English */
  outdatedCol?: string;
  /** Shown when the app has no German for this type at all */
  languageNote?: string;
  /** Paid content: goes out through the locked guide file (edge function publish-guide) */
  paid?: boolean;
  /** The app falls back to its built-in copy when a list is empty, so the last live item can't be hidden */
  keepOne?: boolean;
  /** The person can change the order, inside each heading if there are any */
  reorder?: boolean;
  /** The id is picked in the form (field id) instead of made from the title */
  ownId?: boolean;
  /** The app version people have can't show this yet */
  soon?: boolean;
  /** Left out for plugin versions older than this */
  page?: number;
  /** At least one of these fields must be filled in */
  oneOf?: { fields: string[]; message: string };
  fields: Field[];
}

const opts = (o: Record<string, string>) => Object.entries(o).map(([value, label]) => ({ value, label }));

const SECTIONS = opts({
  'beaches': 'Beaches & Sunsets', 'on-water': 'On the Water', 'must-see': 'Must-See Naples', 'arts': 'Arts & Culture',
  'fine-dining': 'Fine Dining', 'waterfront': 'Waterfront Dining', 'dinner': 'Dinner in Town', 'lunch': 'Breakfast & Lunch',
  'desserts': 'Desserts & Ice Cream', 'locals': 'Loved by Locals', 'staples': 'Local Staples', 'florida-food': 'Gator & Florida Flavors',
  'shopping': 'High-End Shopping', 'golf': 'Golf & Pickleball', 'nightlife': 'Nightlife & Live Music', 'kids': 'Kids & Families', 'spas': 'Spas', 'events': 'Events Through the Year', 'sports': 'Game Day', 'fishing': 'Fishing', 'rainy-day': 'Rainy Day', 'day-trips': 'Day Trips', 'nearby': 'Marco, Sanibel & Everglades City',
});

const ICONS = opts({
  'accessibility-outline': 'Accessibility',
  'card-outline': 'Bank card',
  'beer-outline': 'Beer',
  'bicycle-outline': 'Bicycle',
  'boat-outline': 'Boat',
  'bug-outline': 'Bug',
  'calendar-outline': 'Calendar',
  'car-outline': 'Car',
  'time-outline': 'Clock',
  'medkit-outline': 'First aid',
  'fish-outline': 'Fish',
  'restaurant-outline': 'Fork and knife',
  'heart-outline': 'Heart',
  'information-circle-outline': 'Information',
  'leaf-outline': 'Leaf',
  'map-outline': 'Map',
  'cash-outline': 'Money',
  'paw-outline': 'Paw',
  'people-outline': 'People',
  'call-outline': 'Phone',
  'airplane-outline': 'Plane',
  'shirt-outline': 'Shirt',
  'cart-outline': 'Shopping cart',
  'thunderstorm-outline': 'Storm',
  'happy-outline': 'Smile',
  'sunny-outline': 'Sun',
  'partly-sunny-outline': 'Sun and cloud',
  'umbrella-outline': 'Umbrella',
  'warning-outline': 'Warning',
  'water-outline': 'Water drop',
  'wifi-outline': 'Wi-Fi',
  'eye-outline': 'Eye',
  'flash-outline': 'Lightning bolt',
  'navigate-outline': 'Direction arrow',
  'wine-outline': 'Wine glass',
});

/** Columns shared by the app's own content tables (supabase/app_content.sql). */
const APP = { idType: 'text', removedCol: 'removed_at', outdatedCol: 'de_outdated', sortCol: 'sort', keepOne: true } as const;

/** For content that needs the first app update after launch. Take it out once that update is live. */
const SOON = 'The app can\'t show this yet. It appears after the next app update.';

const mapQuery: Field = { name: 'map_query', label: 'What to search in Google Maps', type: 'text', required: true, min: 3, max: 150, help: 'The name and address. The Directions button uses this.' };

export const TYPES: Record<string, ContentType> = {
  events: {
    table: 'events',
    label: 'Events',
    one: 'event',
    about: 'The events calendar in the app and on your website.',
    idType: 'int',
    titleField: 'title',
    subFields: ['starts_at', 'venue'],
    order: 'starts_at, id',
    past: ['ends_at', 'starts_at'],
    languageNote: 'Events are shown in the language you type here, to everyone.',
    fields: [
      { name: 'title', label: 'Name of the event', type: 'text', required: true, max: 120 },
      { name: 'kind', label: 'Kind of event', type: 'select', required: true, initial: 'community', options: opts({ music: 'Music', theater: 'Theater', food: 'Food', family: 'Family', festival: 'Festival', market: 'Market', sports: 'Sports', arts: 'Arts', community: 'Community' }) },
      { name: 'all_day', label: 'All day, or no exact time yet', type: 'yesno', initial: false },
      { name: 'starts_at', label: 'Starts', type: 'datetime', required: true, help: 'Naples time.' },
      { name: 'ends_at', label: 'Ends', type: 'datetime', help: 'Leave empty if you don\'t know. For something that lasts several days, put the last day here.' },
      { name: 'venue', label: 'Where', type: 'text', max: 120 },
      { name: 'address', label: 'Address', type: 'text', max: 200 },
      { name: 'area_id', label: 'Neighborhood', type: 'select', numeric: true, options: 'areas', help: 'Leave empty if it is for everyone.' },
      { name: 'description', label: 'Description', type: 'long', max: 1000 },
      { name: 'price_text', label: 'Price', type: 'text', max: 60, help: 'For example: Free, or From $45.' },
      { name: 'url', label: 'Web page', type: 'url' },
      { name: 'ticket_url', label: 'Ticket page', type: 'url' },
      { name: 'for_visitors', label: 'Interesting for visitors', type: 'yesno', initial: true },
    ],
  },
  deals: {
    table: 'deals',
    label: 'Deals',
    one: 'deal',
    about: 'Offers from businesses in your directory. The app hides Deals while there are none.',
    idType: 'int',
    titleField: 'title',
    subFields: ['business_id', 'ends_on'],
    order: 'created_at desc, id desc',
    past: ['ends_on'],
    languageNote: 'Deals are shown in the language you type here, to everyone.',
    fields: [
      { name: 'business_id', label: 'Business', type: 'select', numeric: true, required: true, options: 'businesses' },
      { name: 'title', label: 'The offer', type: 'text', required: true, max: 120, help: 'For example: 10% off lunch.' },
      { name: 'details', label: 'Details and conditions', type: 'long', max: 1000 },
      { name: 'promo_code', label: 'Promo code', type: 'text', max: 40 },
      { name: 'url', label: 'Web page', type: 'url' },
      { name: 'starts_on', label: 'First day', type: 'date', help: 'Leave empty to start right away.' },
      { name: 'ends_on', label: 'Last day', type: 'date', help: 'It disappears from the app after this day. Leave empty for no end.' },
      { name: 'for_visitors', label: 'Show to visitors', type: 'yesno', initial: true },
      { name: 'for_locals', label: 'Show to locals', type: 'yesno', initial: true },
    ],
  },
  stays: {
    ...APP,
    table: 'app_stays',
    label: 'Places to stay',
    one: 'place to stay',
    about: 'Your hotel and resort picks.',
    titleField: 'name',
    subFields: ['area', 'price'],
    groupField: 'group_key',
    order: 'sort, name',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, min: 2, max: 80 },
      { name: 'group_key', label: 'Show under', type: 'select', required: true, options: opts({ gulf: 'On the beach in Naples', town: 'In Old Naples, near Fifth Avenue and Third Street', more: 'More around Naples', marco: 'Marco Island', nearby: 'Nearby' }) },
      { name: 'area', label: 'Town', type: 'text', required: true, min: 2, max: 60, help: 'For example: Naples, or Bonita Springs.' },
      { name: 'area_slug', label: 'Neighborhood', type: 'select', options: 'areaSlugs', help: 'Used when someone filters by neighborhood.' },
      { name: 'price', label: 'Price level', type: 'select', required: true, options: opts({ '$$': '$$ (mid-range)', '$$$': '$$$ (expensive)', '$$$$': '$$$$ (luxury)' }) },
      { name: 'website', label: 'Hotel\'s own website', type: 'url', required: true, max: 300 },
      { name: 'blurb', label: 'Description', type: 'long', required: true, min: 10, max: 400, de: 'blurb_de', deMax: 500 },
      { name: 'beach', label: 'On the beach', type: 'yesno', initial: false },
    ],
  },
  parking: {
    ...APP,
    table: 'app_parking',
    label: 'Parking and beach prices',
    one: 'parking spot',
    about: 'Garages, beach parking and what they cost.',
    titleField: 'name',
    subFields: ['price'],
    groupField: 'group_key',
    order: 'sort, name',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, min: 2, max: 100, de: 'name_de', deMax: 120 },
      { name: 'price', label: 'Price', type: 'text', required: true, max: 60, de: 'price_de', deMax: 80, help: 'For example: $5 an hour.' },
      { name: 'free', label: 'It is free', type: 'yesno', initial: false },
      { name: 'text', label: 'Good to know', type: 'long', required: true, min: 10, max: 500, de: 'text_de', deMax: 600 },
      { name: 'group_key', label: 'Show under', type: 'select', required: true, options: opts({ downtown: 'Downtown', cityBeach: 'City of Naples beaches', countyBeach: 'County and state beaches' }) },
      { name: 'restrooms', label: 'Restrooms', type: 'unsure' },
      mapQuery,
      { name: 'checked_on', label: 'Day you checked the price', type: 'date', required: true, initial: 'today', help: 'The app shows the newest of these dates as "Prices checked".' },
    ],
  },
  notices: {
    ...APP,
    keepOne: false,
    table: 'app_notices',
    label: 'Notice at the top',
    one: 'notice',
    about: 'A short message at the top of the app, like a beach closure or red tide. No ads or paid messages here: Google has been told the app has none. ' + SOON,
    soon: true,
    page: 2,
    reorder: true,
    titleField: 'title',
    subFields: ['level', 'ends_at'],
    order: 'sort, starts_at',
    past: ['ends_at'],
    languageNote: SOON + ' It shows one notice at a time: the first one on the list that is running.',
    fields: [
      { name: 'title', label: 'Headline', type: 'text', required: true, min: 2, max: 60, de: 'title_de', deMax: 70, help: 'For example: Naples Pier is closed.' },
      { name: 'text', label: 'Message', type: 'long', required: true, min: 10, max: 300, de: 'text_de', deMax: 360 },
      { name: 'level', label: 'Kind', type: 'select', required: true, initial: 'info', options: opts({ info: 'Good to know', warning: 'Warning (alert color)' }) },
      { name: 'audience', label: 'Who sees it', type: 'select', required: true, initial: 'all', options: opts({ all: 'Everyone', visitors: 'Visitors', locals: 'Locals' }) },
      { name: 'link', label: 'Web page with more', type: 'url', max: 300, noPay: true, help: 'For example the city or county page. Never a page where people can pay: Google doesn\'t allow that.' },
      { name: 'starts_at', label: 'Starts', type: 'datetime', emptyNow: true, help: 'Naples time. Leave empty to start right away.' },
      { name: 'ends_at', label: 'Ends', type: 'datetime', help: 'It disappears by itself at this time. Leave empty to keep it until you hide it.' },
    ],
  },
  places: {
    ...APP,
    table: 'guide_places',
    label: 'Guide places',
    one: 'place',
    about: 'Beaches, restaurants, shops and sights in the paid guide.',
    paid: true,
    titleField: 'name',
    subFields: ['area', 'price'],
    groupField: 'section',
    order: 'sort, name',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, min: 2, max: 80, de: 'name_de' },
      { name: 'section', label: 'Section', type: 'select', required: true, options: SECTIONS },
      { name: 'area', label: 'Where it is', type: 'text', required: true, min: 2, max: 60, de: 'area_de', help: 'For example: Old Naples.' },
      { name: 'blurb', label: 'Description', type: 'long', required: true, min: 10, max: 500, de: 'blurb_de', deMax: 600 },
      { name: 'tip', label: 'Local tip', type: 'long', emptyText: true, max: 500, de: 'tip_de', deMax: 600, help: 'What a neighbor would tell a friend.' },
      { name: 'price', label: 'Price level', type: 'select', options: opts({ '$': '$', '$$': '$$', '$$$': '$$$', '$$$$': '$$$$' }) },
      { name: 'website', label: 'Website', type: 'url', max: 300 },
      mapQuery,
      { name: 'pin', label: 'Pin on the map', type: 'pin', help: 'In Google Maps, press and hold on the spot, then copy the two numbers here. Without it, the place has no pin.' },
      { name: 'zone', label: 'Area on your map picture', type: 'select', options: opts({ lee: 'Fort Myers, Sanibel & Estero', bonita: 'Bonita Springs', north: 'North Naples', midtown: 'Midtown', downtown: 'Downtown', east: 'East Naples', marco: 'Marco Island & Keewaydin', everglades: 'Everglades', inland: 'Golden Gate, Immokalee & Ave Maria' }) },
      { name: 'since', label: 'Year it opened', type: 'number', whole: true, min: 1850, max: 2100, help: 'After 10 years it gets a "Local staple" badge.' },
      { name: 'badge', label: 'Badge', type: 'text', max: 40, de: 'badge_de', deMax: 50, help: 'For example: Michelin Guide 2026.' },
      { name: 'waterfront', label: 'On the water', type: 'yesno', initial: false },
      { name: 'group_name', label: 'Heading inside the section', type: 'select', options: opts(Object.fromEntries(['The big three', 'More places to shop', 'Clothing', 'Jewelry & watches', 'Shoes', 'Boat rentals', 'Marco Island', 'Sanibel & Captiva', 'Everglades City'].map((x) => [x, x]))), help: 'Only used in Shopping, On the Water and the nearby towns.' },
      { name: 'also', label: 'Also show in', type: 'multi', options: SECTIONS },
      { name: 'neighbor_votes', label: 'Neighbor votes', type: 'number', whole: true, min: 1, max: 100000, help: 'Shown as "Picked by 84 neighbors". Only real counts, please. ' + SOON },
    ],
  },
  tips: {
    ...APP,
    table: 'guide_tips',
    label: 'Know Before You Go tips',
    one: 'tip',
    about: 'Practical advice in the paid guide.',
    paid: true,
    titleField: 'title',
    subFields: [],
    order: 'sort, title',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, min: 2, max: 60, de: 'title_de', deMax: 70 },
      { name: 'text', label: 'Text', type: 'long', required: true, min: 10, max: 900, de: 'text_de', deMax: 1000 },
      { name: 'icon', label: 'Small picture', type: 'select', required: true, initial: 'information-circle-outline', options: ICONS },
    ],
  },
  lingo: {
    ...APP,
    table: 'guide_lingo',
    label: 'Local lingo',
    one: 'word',
    about: 'Words visitors hear around Naples, in the paid guide.',
    paid: true,
    titleField: 'term',
    subFields: ['say'],
    groupField: 'group_key',
    order: 'sort, term',
    fields: [
      { name: 'term', label: 'Word or phrase', type: 'text', required: true, max: 40, help: 'Stays in English for German readers, because that is what they will hear.' },
      { name: 'say', label: 'How to say it', type: 'text', max: 40, help: 'Only if it trips people up, like luh-NIGH.' },
      { name: 'text', label: 'What it means', type: 'long', required: true, min: 5, max: 400, de: 'text_de', deMax: 500 },
      { name: 'group_key', label: 'Show under', type: 'select', required: true, options: opts({ people: 'People and local life', season: 'Season and weather', places: 'Places and roads', nature: 'Nature', beach: 'Beach, boats and fishing', food: 'Food' }) },
    ],
  },
  famous: {
    ...APP,
    table: 'guide_famous',
    label: 'Famous Neighbors',
    one: 'person',
    about: 'Well-known people with a home here, in the paid guide.',
    paid: true,
    titleField: 'name',
    subFields: ['who', 'town'],
    order: 'sort, name',
    oneOf: { fields: ['sources', 'source_url'], message: 'Please add a source that says this person lives or lived here.' },
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, min: 2, max: 60 },
      { name: 'who', label: 'Known as', type: 'text', required: true, min: 2, max: 60, de: 'who_de', deMax: 70, help: 'For example: Rock singer.' },
      { name: 'bio', label: 'Career', type: 'long', required: true, min: 10, max: 400, de: 'bio_de', deMax: 500, help: 'Career only. No address, street, family or health details.' },
      { name: 'town', label: 'Town', type: 'select', required: true, options: opts({ 'Naples': 'Naples', 'Marco Island': 'Marco Island' }) },
      { name: 'part_time', label: 'Lives here part of the year', type: 'yesno', initial: false },
      { name: 'past', label: 'Lived here in the past, or has died', type: 'yesno', initial: false },
      { name: 'sources', label: 'Source', type: 'multi', options: opts({ pc: 'Paradise Coast tourism office', ndn: 'Naples Daily News' }) },
      { name: 'source_name', label: 'Another source: name', type: 'text', max: 100 },
      { name: 'source_url', label: 'Another source: web page', type: 'url', max: 300 },
    ],
  },
  itineraries: {
    ...APP,
    table: 'guide_itineraries',
    label: 'Itineraries',
    one: 'itinerary',
    about: 'Ready-made days. Add the itinerary here, then its stops below. ' + SOON,
    paid: true,
    soon: true,
    page: 2,
    reorder: true,
    titleField: 'title',
    subFields: ['length'],
    order: 'sort, title',
    languageNote: SOON,
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, min: 2, max: 60, de: 'title_de', deMax: 70 },
      { name: 'length', label: 'How long it takes', type: 'text', required: true, min: 2, max: 40, de: 'length_de', deMax: 50, help: 'For example: One day.' },
      { name: 'intro', label: 'Introduction', type: 'long', required: true, min: 10, max: 300, de: 'intro_de', deMax: 360 },
      { name: 'icon', label: 'Small picture', type: 'select', required: true, initial: 'map-outline', options: ICONS },
    ],
  },
  stops: {
    ...APP,
    table: 'guide_itinerary_stops',
    label: 'Itinerary stops',
    one: 'stop',
    about: 'What to do on each itinerary, stop by stop. ' + SOON,
    paid: true,
    soon: true,
    page: 2,
    reorder: true,
    titleField: 'text',
    subFields: ['time', 'place_id'],
    groupField: 'itinerary_id',
    order: 'sort, id',
    languageNote: SOON + ' A new stop goes last. You can move it with Change the order.',
    fields: [
      { name: 'itinerary_id', label: 'Itinerary', type: 'select', required: true, options: 'itineraries' },
      { name: 'time', label: 'When', type: 'text', required: true, max: 30, de: 'time_de', deMax: 40, help: 'For example: 8:00, Sunset, or Day 2, morning.' },
      { name: 'text', label: 'What to do', type: 'long', required: true, min: 5, max: 300, de: 'text_de', deMax: 360 },
      { name: 'place_id', label: 'Guide place', type: 'select', options: 'places', help: 'Adds its map link and card. If you hide that place later, the stop still shows, without them.' },
    ],
  },
  fishing: {
    ...APP,
    table: 'guide_fishing_points',
    label: 'Fishing rules and license',
    one: 'point',
    about: 'Rules and license prices. Wrong ones can get a visitor fined, so check the official page. ' + SOON,
    paid: true,
    soon: true,
    page: 2,
    reorder: true,
    titleField: 'text',
    subFields: ['checked_on'],
    groupField: 'box',
    order: 'sort, id',
    languageNote: SOON,
    fields: [
      { name: 'box', label: 'Show under', type: 'select', required: true, options: opts({ rules: 'Before you fish', license: 'How to get a fishing license' }) },
      { name: 'text', label: 'Text', type: 'long', required: true, min: 10, max: 400, de: 'text_de', deMax: 480 },
      { name: 'source_url', label: 'Official page that says so', type: 'url', required: true, max: 300, help: 'For example a page on myfwc.com.' },
      { name: 'checked_on', label: 'Day you checked it', type: 'date', required: true, initial: 'today', help: 'The app shows the newest of these dates under each box.' },
    ],
  },
  fish: {
    ...APP,
    table: 'guide_fish',
    label: 'Local fish',
    one: 'fish',
    about: 'The fish you can catch around Naples. ' + SOON,
    paid: true,
    soon: true,
    page: 2,
    reorder: true,
    titleField: 'name',
    subFields: ['season'],
    order: 'sort, name',
    languageNote: SOON,
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, min: 2, max: 40, de: 'name_de', deMax: 50 },
      { name: 'season', label: 'Season', type: 'text', required: true, min: 2, max: 60, de: 'season_de', deMax: 70 },
      { name: 'text', label: 'Description', type: 'long', required: true, min: 10, max: 400, de: 'text_de', deMax: 480 },
    ],
  },
  photos: {
    ...APP,
    keepOne: false,
    table: 'guide_photos',
    label: 'Photos',
    one: 'photo',
    about: 'Pictures for guide places and fish. ' + SOON,
    paid: true,
    soon: true,
    page: 2,
    ownId: true,
    titleField: 'id',
    subFields: ['credit'],
    order: 'sort, id',
    languageNote: SOON + ' If the app already has a picture for the place, yours takes over.',
    fields: [
      { name: 'id', label: 'Photo of', type: 'select', required: true, fixed: true, options: 'photoFor' },
      { name: 'photo', label: 'Picture', type: 'photo', required: true, help: 'A wide picture works best. Hidden details such as where it was taken are removed. The picture itself can be opened by anyone who has its link.' },
      { name: 'rights', label: 'Who took this photo?', type: 'select', required: true, internal: true, options: opts({ own: 'I took it myself', permission: 'Someone else, and they said I may use it', license: 'It has a free license, like Creative Commons' }) },
      { name: 'rights_note', label: 'Who said yes, and when', type: 'text', min: 5, max: 200, internal: true, requiredIf: { field: 'rights', value: 'permission' }, help: 'Only needed if someone gave you permission. Never shown in the app.' },
      { name: 'credit', label: 'Credit under the photo', type: 'text', required: true, min: 2, max: 120, de: 'credit_de', deMax: 140, help: 'For example: Photo: The Turtle Club. For a free license, name the photographer and the license.' },
    ],
  },
};
