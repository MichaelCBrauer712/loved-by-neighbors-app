// Self-guided tours in the Naples Visitor Guide (paid content).
// STARTER VERSION, December 2026: written stops with a map button each.
// The "Real Naples" stories are meant to be filled in with stories from
// long-time locals in the Neighbors groups.

export interface TourStop {
  name: string;
  what: string;
  tip?: string;
  mapQuery: string;
  /** Where the stop is, for the live tour map. Approximate for area stops. */
  at: [number, number];
  /** e.g. "5 min walk" to the next stop */
  next?: string;
}

export interface Tour {
  id: string;
  title: string;
  kind: 'walk' | 'drive';
  length: string;
  bestTime: string;
  intro: string;
  stops: TourStop[];
}

export const TOURS: Tour[] = [
  {
    id: 'old-naples-stroll',
    title: 'Old Naples Stroll',
    kind: 'walk',
    length: 'About 2 hours, 2 miles',
    bestTime: 'Start mid-afternoon and finish at sunset',
    intro:
      'Naples started as a tiny Gulf resort town in the 1880s. This walk takes you from the main street to the beach and the bay, through the old cottages that started it all.',
    stops: [
      {
        name: 'Fifth Avenue South',
        what: 'Start on Naples\u2019 main street with a coffee. Wander a few blocks of galleries and boutiques.',
        tip: 'Use the city parking garage a block off the avenue.',
        mapQuery: 'Fifth Avenue South and 8th Street South Naples FL',
        at: [26.14196, -81.79745],
        next: '5 min walk south on 8th St',
      },
      {
        name: 'Cambier Park',
        what: 'Shady downtown park with a bandshell, home to outdoor concerts and art shows in season.',
        mapQuery: 'Cambier Park Naples FL',
        at: [26.13973, -81.7969],
        next: '5 min walk to Third Street',
      },
      {
        name: 'Third Street South',
        what: 'The historic shopping district, built in old beach cottages two blocks from the Gulf.',
        tip: 'On Saturday mornings this is the farmers market.',
        mapQuery: 'Third Street South Naples FL',
        at: [26.136, -81.8013],
        next: '3 min walk to Broad Avenue',
      },
      {
        name: 'Olde Naples Building',
        what: 'Built in 1921, this one building was Naples\u2019 first town hall and courthouse, and over the years its post office, pharmacy, library, movie theater and playhouse.',
        tip: 'It\u2019s a private building now, so enjoy it from the sidewalk.',
        mapQuery: 'Olde Naples Building Third Street South Broad Avenue Naples FL',
        at: [26.13355, -81.80155],
        next: '8 min walk toward the Gulf on 12th Ave S',
      },
      {
        name: 'Palm Cottage',
        what: 'Built in 1895, one of the oldest homes in Naples and now run by the Naples Historical Society. Don\u2019t miss the Norris Gardens out back, full of tropical plants.',
        tip: 'Check opening times before you go if you want to tour inside. The gardens are part of the tour.',
        mapQuery: 'Palm Cottage 137 12th Ave S Naples FL',
        at: [26.13213, -81.80424],
        next: '2 min walk to the beach',
      },
      {
        name: 'Naples Beach at the Pier',
        what: 'The historic pier is being rebuilt after Hurricane Ian and is expected back around mid-2027. The beach beside it is still the classic sunset spot. Nearby stood the Naples Hotel, the 1889 resort where the town began; guests arrived by steamship at the pier.',
        tip: 'Watch for the green flash in the second after the sun drops on a clear evening.',
        mapQuery: 'Naples Pier 25 12th Ave S Naples FL',
        at: [26.13175, -81.80695],
        next: '2 min walk to Gulf Shore Blvd',
      },
      {
        name: 'The Historic District cottages',
        what: 'Walk the quiet streets of the Historic District, where old wooden beach cottages with wide porches still sit among the big new homes. An old canal once cut through this neighborhood.',
        tip: 'These are private homes, so stay on the street and sidewalk.',
        mapQuery: 'Gulf Shore Blvd S and 12th Ave S Naples FL',
        at: [26.1305, -81.8055],
        next: '15 min walk east along 12th Ave S to the bay',
      },
      {
        name: 'Crayton Cove',
        what: 'End at the bay side of town, where the fishing charters dock. Dinner at The Dock at Crayton Cove is a Naples tradition.',
        tip: 'The Dock is walk-in only, so expect a wait at sunset in season.',
        mapQuery: 'The Dock at Crayton Cove Naples',
        at: [26.13296, -81.79418],
      },
    ],
  },
  {
    id: 'real-naples-drive',
    title: 'The Real Naples',
    kind: 'drive',
    length: 'Most of a day, about 100 miles round trip',
    bestTime: 'Leave by 9 AM, back by mid-afternoon',
    intro:
      'Most visitors never leave the beach. This drive shows the Naples that long-time locals know: the working waterfront, the wide-open Estates, and the edge of the Everglades.',
    stops: [
      {
        name: 'Bayshore Arts District',
        what: 'A once-forgotten stretch of East Naples, now full of murals, small galleries and local hangouts.',
        tip: 'Grab breakfast nearby and walk a few blocks of murals.',
        mapQuery: 'Bayshore Drive Naples FL',
        at: [26.1252, -81.771],
        next: '5 min drive',
      },
      {
        name: 'Tin City',
        what: 'Old fish-processing sheds from Naples\u2019 working-waterfront days, now shops on the bay.',
        mapQuery: 'Tin City Naples FL',
        at: [26.14134, -81.79053],
        next: '3 min drive',
      },
      {
        name: 'Naples Depot Museum',
        what: 'The 1927 railroad depot that brought the first trains to Naples, now a free history museum.',
        mapQuery: 'Naples Depot Museum 1051 5th Ave S',
        at: [26.14276, -81.793],
        next: '5 min drive east on US-41',
      },
      {
        name: 'Collier Museum at Government Center',
        what: 'Five acres of county history: a logging locomotive, a Sherman tank, swamp buggies, a Seminole village, restored old Naples cottages and a native plant garden.',
        tip: 'Free, Tuesday to Saturday, 9 am to 4 pm.',
        mapQuery: 'Collier Museum at Government Center 3331 Tamiami Trail E Naples FL',
        at: [26.1293, -81.7648],
        next: '25 min drive northeast on Airport-Pulling Rd and Golden Gate Pkwy',
      },
      {
        name: 'Golden Gate Estates',
        what: 'Big wooded lots, horses and dirt side roads. This is where many of our Neighbors members live, and it\u2019s nothing like the beach side of town.',
        tip: 'Drive slowly on the side roads. Deer, turkeys and the odd Florida panther crossing sign are part of the scenery.',
        mapQuery: 'Golden Gate Blvd and Wilson Blvd Naples FL',
        at: [26.1993, -81.6068],
        next: '40 min drive south on Collier Blvd to US-41, then east',
      },
      {
        name: 'Bay City Walking Dredge',
        what: 'This 1924 machine "walked" through the swamp on giant feet, digging the canal and piling up the roadbed that became the Tamiami Trail. It is a national engineering landmark.',
        tip: 'It\u2019s inside Collier-Seminole State Park, which charges a small entry fee per car.',
        mapQuery: 'Bay City Walking Dredge Collier-Seminole State Park',
        at: [25.96335, -81.60397],
        next: '25 min drive east on US-41',
      },
      {
        name: 'Tamiami Trail to the Everglades',
        what: 'US-41 cuts straight through cypress swamp and sawgrass. Watch the canals beside the road for alligators and wading birds.',
        tip: 'Pull over only at marked areas. The shoulders are narrow.',
        mapQuery: 'Tamiami Trail East Ochopee FL',
        at: [25.9085, -81.38],
        next: '5 min drive east past SR-29',
      },
      {
        name: 'Ochopee Post Office',
        what: 'The smallest post office in the United States, a tiny white shed by the road that still sells stamps and handles mail.',
        tip: 'Mail a postcard from here. It\u2019s a great souvenir.',
        mapQuery: 'Ochopee Post Office Tamiami Trail East Ochopee FL',
        at: [25.90129, -81.29728],
        next: '5 min back west, then 15 min south on SR-29',
      },
      {
        name: 'Everglades City and Chokoloskee',
        what: 'A tiny fishing town at the edge of the Ten Thousand Islands. It was the county seat until 1962: see the 1928 courthouse and the Museum of the Everglades in the old 1927 laundry, then the historic Smallwood Store trading post on Chokoloskee.',
        tip: 'Stone crab season runs mid-October to May, and this is the place to try it fresh.',
        mapQuery: 'Smallwood Store Chokoloskee FL',
        at: [25.85726, -81.38595],
      },
    ],
  },
];
