// "The Story of Naples" (paid guide): history plus local stories.
// Researched December 2026. Each fact was checked against the sources in
// HISTORY_SOURCES. German lives in src/i18n/de.ts (DE_HISTORY), same order.

export interface HistoryEntry {
  id: string;
  when: string;
  title: string;
  text: string;
  /** A "Local story" told around here, shown with its own badge */
  story?: boolean;
}

export const HISTORY_INTRO =
  'Naples went from a mangrove wilderness reachable only by boat to one of the wealthiest towns in America in about a century. Here is how it happened, with the local stories that long-time residents still tell.';

export const HISTORY: HistoryEntry[] = [
  {
    id: 'calusa',
    when: 'Before 1700',
    title: 'The Calusa, the "Shell People"',
    text: 'People have lived on this coast for thousands of years. By the time the Spanish arrived, the Calusa ruled Southwest Florida. They did not farm. They lived off the fish and shellfish of the estuaries and built towns on huge mounds of shell. Juan Ponce de León is credited with reaching this coast in 1513, and the Calusa fought off the Spanish for generations. Their shell mounds still rise out of the Ten Thousand Islands.',
  },
  {
    id: 'seminole',
    when: '1700s to 1800s',
    title: 'Seminole and Miccosukee',
    text: 'As the Calusa disappeared, Seminole people moved into Florida. During the Seminole Wars of the 1800s, many retreated deep into the Big Cypress and the Everglades, where the U.S. Army could not follow. Their descendants, the Seminole Tribe and the Miccosukee Tribe, still live here. You will drive past Miccosukee land on the Tamiami Trail.',
  },
  {
    id: 'founding',
    when: '1885 to 1890',
    title: 'A resort named after Italy',
    text: 'In 1885 Kentucky senator and former Confederate general John Stuart Williams and Louisville newspaper publisher Walter Haldeman scouted this coast for a winter resort. Promoters wrote that the bay surpassed the Bay of Naples in Italy, and the name stuck. The Naples Town Improvement Company bought 3,712 acres at about $3 an acre in 1886. With no roads in, guests came by steamship to a pier built in 1888. The 16-room Naples Hotel opened in 1889, and its first guest was Rose Cleveland, the President\'s sister. In 1890 Haldeman bought the whole company, hotel, pier and steamship included, at auction for $50,000.',
  },
  {
    id: 'watson',
    when: '1906 to 1910',
    title: 'The Smallwood Store and Mr. Watson',
    story: true,
    text: 'In 1906 Ted Smallwood opened a trading post on Chokoloskee Island, where Seminole families, hunters and fishermen traded hides, furs and produce for supplies. The store is still there as a museum. Its most famous story is the death of Edgar "Ed" Watson, a sugar-cane farmer on the Chatham River rumored to have killed several people. In October 1910 a group of Chokoloskee men shot him dead at the landing by the store. Writer Peter Matthiessen turned the legend into the novel Killing Mister Watson.',
  },
  {
    id: 'collier',
    when: '1911 to 1920s',
    title: 'Barron Collier buys a wilderness',
    text: 'Barron Gift Collier was born in Memphis in 1873, left school at 16 and made a fortune selling advertising on streetcars in New York and other cities. He first visited this coast on vacation in 1911 and bought Useppa Island for $100,000. Over the next decade he bought more than 1.3 million acres of Southwest Florida, making him the largest private landowner in the state. He married Juliet Carnes in 1907, and they had three sons: Barron Jr., Samuel and Miles. The family company, Barron Collier Companies, is still one of the biggest landowners and developers in the county.',
  },
  {
    id: 'county',
    when: '1923',
    title: 'How Collier County came to be',
    text: 'Collier offered a deal: he would pay to finish the stalled Tamiami Trail across the swamp if the state carved out a new county and named it after him. On May 8, 1923 the Florida Legislature created Collier County from the southern part of Lee County. The county seat was Everglades, today\'s Everglades City, which Collier ran almost as a company town. His old laundry building is now the Museum of the Everglades. Naples itself became a town on December 1, 1923.',
  },
  {
    id: 'trail',
    when: '1915 to 1928',
    title: 'Building the Tamiami Trail',
    text: 'The name joins TAMpa and MIAMI. Work began in 1915, but by 1922 the state had run out of money. To prove the route was possible, a group of 29 "Trail Blazers" set out from Fort Myers in April 1923 in Model T Fords and other vehicles. They were feared lost in the swamp, and the first of them reached Miami 19 days later. Collier\'s money then pushed the road through. Crews lived on floating barges and in camps in the swamp, fighting mosquitoes, snakes and heat. They blasted the limestone with an estimated 2.6 million sticks of dynamite, and machines like the Bay City Walking Dredge scooped the rock into a roadbed. The Trail opened on April 26, 1928, after 13 years and about $8 million. The railroad had reached Naples a year earlier, in 1927.',
  },
  {
    id: 'dredge',
    when: 'Today',
    title: 'See the walking dredge',
    story: true,
    text: 'The Bay City Walking Dredge "walked" across the wet ground on four big feet while its bucket dug the canal and piled up the road. Two operators ran it in 10-hour shifts six days a week. It is the last one of its kind, a national engineering landmark, and you can see it at Collier-Seminole State Park on US-41, about 20 minutes south of Naples.',
  },
  {
    id: 'park',
    when: '1940s',
    title: 'War, a national park and a city',
    text: 'An Army air field opened in Naples in 1943 and later became Naples Airport. In 1947 President Truman dedicated Everglades National Park, which protects the wild land south and east of Everglades City. Naples became a city in 1949, still small enough that everyone knew each other.',
  },
  {
    id: 'donna',
    when: '1960 to 1962',
    title: 'Hurricane Donna moves the county seat',
    text: 'In September 1960 Hurricane Donna made a direct hit on Naples and flooded Everglades City. After the storm, the county government left Everglades City and moved to a new government center in East Naples in 1962. Everglades City went back to being a quiet fishing village. In the 1960s the Deltona Corporation began turning Marco Island into the resort town it is today.',
  },
  {
    id: 'square-grouper',
    when: '1970s to 1980s',
    title: 'The square grouper years',
    story: true,
    text: 'Fishing in Everglades City and Chokoloskee was getting harder, and the National Park Service had announced a ban on commercial fishing inside the park. Men who knew every channel in the Ten Thousand Islands found a better-paying catch. At night they ran their fishing boats out to "mother ships" waiting offshore and brought back bales of marijuana, earning as much as $10,000 a night. Bales dumped overboard and found floating in the Gulf were jokingly called "square grouper." On July 7, 1983 federal and local officers blocked State Road 29, the only road into town, and made dozens of arrests in what became Operation Everglades. By the end, more than 250 people had been arrested or indicted, a large share of the town\'s grown men. The 2011 documentary Square Grouper tells the story, and some locals will still tell it to you over stone crab.',
  },
  {
    id: 'mangroves',
    when: 'Always',
    title: 'The mangroves that made this coast',
    text: 'The Ten Thousand Islands are mostly mangrove islands. Three kinds grow here: red mangroves standing on arching prop roots at the water\'s edge, black mangroves with fingers of roots poking up from the mud, and white mangroves on higher ground. Their roots shelter baby snook, redfish, tarpon, shrimp and crabs, so the mangroves feed most of the fishing this area is famous for. They also break storm surge and hold the shoreline together. Florida protects them by law, and Rookery Bay National Estuarine Research Reserve, between Naples and Marco Island, protects about 110,000 acres of them. The best way to see them is by kayak or on the Clam Pass boardwalk.',
  },
  {
    id: 'today',
    when: 'Today',
    title: 'Paradise Coast',
    text: 'Hurricane Ian in 2022 damaged the pier and much of the waterfront, and Naples rebuilt again, as it always has. Today the city is known for beaches, golf, fine dining and the arts, while Golden Gate Estates, Immokalee and Everglades City keep the older working Florida alive. Many people in our Neighbors groups have watched all of it change over 30 years or more, and they are the best source for the stories that never made the history books.',
  },
];

/** Where these facts come from. Shown at the bottom of the history screen. */
export const HISTORY_SOURCES = [
  'Naples, Florida; Collier County, Florida; Barron Collier; Tamiami Trail; Operation Everglades; Ted Smallwood Store (Wikipedia)',
  'A Quick History of Naples & the Paradise Coast (Naples, Marco Island, Everglades CVB, paradisecoast.com)',
  'Bay City Walking Dredge (Florida State Parks)',
  'Florida Department of Environmental Protection: Florida\'s Mangroves',
];
