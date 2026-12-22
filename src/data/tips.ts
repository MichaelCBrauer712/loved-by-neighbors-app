// "Know Before You Go": practical tips for visitors (paid guide).
// Researched December 2026. German in src/i18n/de.ts (DE_TIPS), keyed by id.

export interface Tip {
  id: string;
  icon: string; // Ionicons name
  title: string;
  text: string;
}

export const TIPS: Tip[] = [
  {
    id: 'seasons',
    icon: 'partly-sunny-outline',
    title: 'When to come',
    text: 'January to April is high season: sunny, mild and busy, with the highest prices. Book dinners and tee times ahead. May to October is hot and humid, with short thunderstorms most summer afternoons, but it is quieter and cheaper. Many restaurants run summer specials.',
  },
  {
    id: 'hurricanes',
    icon: 'thunderstorm-outline',
    title: 'Hurricane season',
    text: 'Hurricane season runs June 1 to November 30, with the most activity from August to October. Storms come with days of warning. Watch the National Hurricane Center, follow Collier County alerts, and consider travel insurance for late-summer trips.',
  },
  {
    id: 'parking',
    icon: 'car-outline',
    title: 'Beach parking',
    text: 'Visitors pay to park at the beaches. City of Naples beach meters are about $5 an hour. County beaches like Vanderbilt, Clam Pass and Barefoot Beach are $10 a day. Delnor-Wiggins State Park is $6 per car. Some beach ends are for permit holders only, and the fine is about $100, so read the sign. Bring a card and your phone to pay. In season, arrive before 10 am.',
  },
  {
    id: 'getting-around',
    icon: 'airplane-outline',
    title: 'Getting here and around',
    text: 'Most visitors fly into Southwest Florida International Airport (RSW) in Fort Myers, about 40 minutes north of downtown Naples. You will want a car, because the area is spread out and buses are limited. Uber and Lyft work well, and downtown Naples, Fifth Avenue and Third Street are easy to explore on foot or by bike.',
  },
  {
    id: 'no-car',
    icon: 'bicycle-outline',
    title: 'Around town without a car',
    text: 'Old Naples is flat and compact. Rent bikes or e-bikes (several shops deliver), or a street-legal golf cart, which may drive on roads with a speed limit of 35 mph or less. Slidr gives free rides in small electric cars around downtown and Old Naples (tip the driver). The Naples Bay water shuttle runs between the City Dock and Crayton Cove with an all-day pass, and the narrated Naples Trolley is a hop-on, hop-off way to see the sights. Collier Area Transit buses run on the main roads, and Uber and Lyft cover the whole area.',
  },
  {
    id: 'longer-drives',
    icon: 'map-outline',
    title: 'Longer drives and tolls',
    text: 'Naples Airport (APF) is mostly private jets and charters. Miami and Fort Lauderdale are about two hours east on I-75, called Alligator Alley, which is a toll road, or on the slower, prettier Tamiami Trail (US-41). Florida tolls are often camera-only: rental cars bill you through their own toll program, usually with a daily fee, so check yours before you go. I-75 is fastest for driving north and south; US-41 has the shops and the lights.',
  },
  {
    id: 'beach-safety',
    icon: 'warning-outline',
    title: 'Beach safety',
    text: 'Shuffle your feet when you wade in, so stingrays feel you coming and swim off. Watch the beach flags for rip currents and jellyfish. Red tide sometimes reaches the coast and can make you cough: check the FWC red tide report. Tiny biting no-see-ums come out at dusk, so bring bug spray, and the sun is strong all year.',
  },
  {
    id: 'turtles',
    icon: 'leaf-outline',
    title: 'Sea turtles and shells',
    text: 'Sea turtles nest on these beaches from May 1 to October 31. During those months, keep beach lights off at night, fill in holes you dig and knock down sandcastles before you leave. Never touch a nest or a hatchling. When shelling, leave any shell with a live animal inside.',
  },
  {
    id: 'wildlife',
    icon: 'eye-outline',
    title: 'Alligators and wildlife',
    text: 'Assume any freshwater pond or canal may have an alligator in it. Keep your distance, keep pets and small children away from the water\u2019s edge, and never feed one: it is illegal in Florida. Manatees and dolphins are protected, so look but do not touch.',
  },
  {
    id: 'dogs',
    icon: 'paw-outline',
    title: 'Bringing your dog',
    text: 'Dogs are not allowed on Collier County beaches. Take them to Dog Beach Park in Bonita Springs, about 25 minutes north, where parking is free. Many restaurant patios welcome dogs: ask when you arrive.',
  },
  {
    id: 'money',
    icon: 'card-outline',
    title: 'Money and tipping',
    text: 'Prices in shops and on menus do not include sales tax, which is added at the register. In restaurants, tip about 18 to 20 percent of the bill, and $1 to $2 per drink at a bar. Check your bill first, because some places add a service charge for large groups. Cards are accepted almost everywhere, and some beach spots are card-only.',
  },
  {
    id: 'driving',
    icon: 'navigate-outline',
    title: 'Driving tips',
    text: 'Speeds are in miles per hour. You may turn right on a red light after a full stop unless a sign says not to. Stop for school buses with flashing red lights. Visitors from abroad should carry their home license, and an International Driving Permit is a good idea. The drinking age is 21, so bring ID to bars.',
  },
  {
    id: 'power',
    icon: 'flash-outline',
    title: 'Plugs and power',
    text: 'The US uses 120-volt power and flat two- or three-pin plugs (types A and B). Visitors from Europe need a plug adapter. Most phone and laptop chargers handle the voltage, but check hair dryers and other appliances.',
  },
  {
    id: 'emergencies',
    icon: 'medkit-outline',
    title: 'Emergencies',
    text: 'Call 911 for police, fire or an ambulance. NCH Baker Hospital is in downtown Naples, and there are walk-in urgent care clinics around town for smaller problems. Pharmacies like CVS and Walgreens are everywhere, and some are open late.',
  },
];
