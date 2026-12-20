// Self-guided tours in the Naples Visitor Guide (paid content).
// STARTER VERSION, December 2026: written stops with a map button each.
// The "Real Naples" stories are meant to be filled in with stories from
// long-time locals in the Neighbors groups.

export interface TourStop {
  name: string;
  what: string;
  tip?: string;
  mapQuery: string;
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
        next: '5 min walk south on 8th St',
      },
      {
        name: 'Cambier Park',
        what: 'Shady downtown park with a bandshell, home to outdoor concerts and art shows in season.',
        mapQuery: 'Cambier Park Naples FL',
        next: '5 min walk to Third Street',
      },
      {
        name: 'Third Street South',
        what: 'The historic shopping district, built in old beach cottages two blocks from the Gulf.',
        tip: 'On Saturday mornings this is the farmers market.',
        mapQuery: 'Third Street South Naples FL',
        next: '10 min walk toward the Gulf on 12th Ave S',
      },
      {
        name: 'Palm Cottage',
        what: 'Built in 1895, one of the oldest homes in Naples and now run by the Naples Historical Society.',
        tip: 'Check opening times before you go if you want to tour inside.',
        mapQuery: 'Palm Cottage 137 12th Ave S Naples FL',
        next: '2 min walk to the beach',
      },
      {
        name: 'Naples Beach at the Pier',
        what: 'The historic pier is being rebuilt after Hurricane Ian and is expected back around mid-2027. The beach beside it is still the classic sunset spot.',
        tip: 'Watch for the green flash in the second after the sun drops on a clear evening.',
        mapQuery: 'Naples Pier 25 12th Ave S Naples FL',
        next: '15 min walk east along 12th Ave S to the bay',
      },
      {
        name: 'Crayton Cove',
        what: 'End at the bay side of town, where the fishing charters dock. Dinner at The Dock at Crayton Cove is a Naples tradition.',
        tip: 'The Dock is walk-in only, so expect a wait at sunset in season.',
        mapQuery: 'The Dock at Crayton Cove Naples',
      },
    ],
  },
  {
    id: 'real-naples-drive',
    title: 'The Real Naples',
    kind: 'drive',
    length: 'Half day, about 90 miles round trip',
    bestTime: 'Leave by 9 AM, back by mid-afternoon',
    intro:
      'Most visitors never leave the beach. This drive shows the Naples that long-time locals know: the working waterfront, the wide-open Estates, and the edge of the Everglades.',
    stops: [
      {
        name: 'Bayshore Arts District',
        what: 'A once-forgotten stretch of East Naples, now full of murals, small galleries and local hangouts.',
        tip: 'Grab breakfast nearby and walk a few blocks of murals.',
        mapQuery: 'Bayshore Drive Naples FL',
        next: '5 min drive',
      },
      {
        name: 'Tin City',
        what: 'Old fish-processing sheds from Naples\u2019 working-waterfront days, now shops on the bay.',
        mapQuery: 'Tin City Naples FL',
        next: '3 min drive',
      },
      {
        name: 'Naples Depot Museum',
        what: 'The 1927 railroad depot that brought the first trains to Naples, now a free history museum.',
        mapQuery: 'Naples Depot Museum 1051 5th Ave S',
        next: '25 min drive east on Golden Gate Pkwy and Golden Gate Blvd',
      },
      {
        name: 'Golden Gate Estates',
        what: 'Big wooded lots, horses and dirt side roads. This is where many of our Neighbors members live, and it\u2019s nothing like the beach side of town.',
        tip: 'Drive slowly on the side roads. Deer, turkeys and the odd Florida panther crossing sign are part of the scenery.',
        mapQuery: 'Golden Gate Blvd and Wilson Blvd Naples FL',
        next: '45 min drive south to US-41, then east',
      },
      {
        name: 'Tamiami Trail to the Everglades',
        what: 'US-41 cuts straight through cypress swamp and sawgrass. Watch the canals beside the road for alligators and wading birds.',
        tip: 'Pull over only at marked areas. The shoulders are narrow.',
        mapQuery: 'Tamiami Trail East Ochopee FL',
        next: '15 min drive south on SR-29',
      },
      {
        name: 'Everglades City and Chokoloskee',
        what: 'A tiny fishing town at the edge of the Ten Thousand Islands, and the historic Smallwood Store trading post on Chokoloskee.',
        tip: 'Stone crab season runs mid-October to May, and this is the place to try it fresh.',
        mapQuery: 'Smallwood Store Chokoloskee FL',
      },
    ],
  },
];
