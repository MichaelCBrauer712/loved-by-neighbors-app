// "Local lingo": words visitors hear around Naples, in our own words.
// Ideas and checks, December 2026: ezclass.io/blog/florida-slang-words (sent by
// Michael), visitfortmyers.com (Sanibel stoop, stingray shuffle, stone crab
// season), paradisecoast.com (swamp buggy, Tamiami Trail, Ten Thousand Islands
// fishing), dictionary.com. More terms from Michael's list, December 2026,
// checked against mentalfloss.com and yourdictionary.com (Florida slang),
// UF/IFAS IN204 (lovebugs), floridamuseum.ufl.edu (palmetto bug),
// smithsonianmag.com (skunk ape), floridasportsman.com (slam, slot).
// German lives in src/i18n/de.ts (DE_LINGO): the English word stays, since
// that is what visitors will hear.

export type LingoGroup = 'people' | 'season' | 'places' | 'nature' | 'beach' | 'food';

export interface LingoTerm {
  id: string;
  group: LingoGroup;
  term: string;
  /** How to say it, for names that trip people up */
  say?: string;
  text: string;
}

export const LINGO_GROUPS: LingoGroup[] = ['people', 'season', 'places', 'nature', 'beach', 'food'];

export const LINGO: LingoTerm[] = [
  { id: 'snowbird', group: 'people', term: 'Snowbird', text: 'Someone who spends the winter here and goes back north in spring. Half your neighbors at the beach may be one.' },
  { id: 'swfl', group: 'people', term: 'SWFL', text: 'Southwest Florida: Naples, Marco Island, Bonita Springs, Fort Myers and the islands. It is not "SoFlo."' },
  { id: '239', group: 'people', term: 'The 239', text: 'The local area code, used as a nickname for the area.' },
  { id: 'lanai', group: 'people', term: 'Lanai', say: 'luh-NIGH', text: 'A covered porch or patio, usually screened to keep the bugs out. If your rental has one, breakfast belongs there.' },
  { id: 'old-florida', group: 'people', term: 'Old Florida', text: 'The Florida from before the high-rises: fish houses, tin roofs, dirt roads. High praise for a restaurant.' },
  { id: 'soflo', group: 'people', term: 'SoFlo', text: 'South Florida, meaning the Miami, Fort Lauderdale and Palm Beach side. Naples is close, but people here say Southwest Florida.' },
  { id: 'cuban-spanish', group: 'people', term: 'Oye, acere, dale', text: 'Cuban Spanish you may hear, more often toward Miami. "Oye" is "hey," "acere" is "buddy" and "dale" is "go ahead" or "hurry up."' },
  { id: 'florida-bath', group: 'people', term: 'Florida bath', text: 'A jump in the pool instead of a shower. A joke, mostly. Please shower before you use a shared pool.' },
  { id: 'hurricane-party', group: 'people', term: 'Hurricane party', text: 'A get-together while a storm is on its way. It is mostly a joke. If officials tell you to leave, leave.' },
  { id: 'swamp-buggy', group: 'people', term: 'Swamp buggy', text: 'A big-wheeled homemade vehicle for driving through swamp. Naples is where they were made famous, and races are still held here.' },

  { id: 'season', group: 'season', term: 'Season', text: 'The busy months, about January to April. "In season" means book dinner early and leave extra time for every drive.' },
  { id: 'season-manners', group: 'season', term: 'Season manners', text: 'Be patient. Roads, beach lots and restaurants are full, and the staff are working hard. Go to the beach early, eat early or late, and cancel a table you will not use.' },
  { id: 'off-season', group: 'season', term: 'Off season', text: 'Summer and early fall. Traffic eases, beaches are quieter and tables are easier to get. It is also hot and stormy, and some places cut their hours or close for a while, so call first.' },
  { id: 'sun-shower', group: 'season', term: 'Sun shower', text: 'Rain while the sun is shining. If a local shrugs and says "It will pass," wait a few minutes. If you hear thunder, get out of the water and go inside.' },

  { id: 'the-trail', group: 'places', term: 'The Trail', text: 'US-41, the Tamiami Trail. The name joins Tampa and Miami, the two cities it connects. Locals also just say "41."' },
  { id: 'alligator-alley', group: 'places', term: 'Alligator Alley', text: 'The toll stretch of I-75 that runs straight across the Everglades to the Fort Lauderdale side. Fill up before you go.' },
  { id: 'fifth-third', group: 'places', term: 'Fifth and Third', text: 'Fifth Avenue South and Third Street South, the two main downtown streets for shopping and dining.' },
  { id: 'old-naples', group: 'places', term: 'Old Naples', text: 'The original downtown by the beach, around the pier, Fifth Avenue South and Third Street South. There is no official line, so everyone draws it a little differently.' },
  { id: 'collier-951', group: 'places', term: 'Collier Boulevard, or 951', text: 'The same road with two names. It runs from Marco Island north past I-75 to Immokalee Road. Directions often use just the number.' },
  { id: 'immokalee-road', group: 'places', term: 'Immokalee Road', text: 'The main east-west road in North Naples. Near the beach the same road is called 111th Avenue North. Allow extra time in the morning and late afternoon.' },
  { id: 'the-estates', group: 'places', term: 'The Estates', text: 'Golden Gate Estates, the wooded area of large lots east of town. It is not the same as Golden Gate City next to it.' },
  { id: 'turnpike', group: 'places', term: 'The Turnpike', text: 'Florida’s Turnpike, the toll road between the Miami area and Central Florida. It does not come to Naples. From here you take I-75.' },
  { id: 'rsw', group: 'places', term: 'RSW', text: 'Southwest Florida International Airport in Fort Myers. It is the airport code, and nobody uses the full name.' },
  { id: 'immokalee', group: 'places', term: 'Immokalee', say: 'im-MOCK-uh-lee', text: 'A farming town inland, and the name of the long road in North Naples that leads toward it.' },
  { id: 'keewaydin', group: 'places', term: 'Keewaydin', say: 'KEY-way-din', text: 'The long barrier island south of Naples that you can only reach by boat.' },
  { id: 'river-of-grass', group: 'places', term: 'River of Grass', text: 'The Everglades. It looks like a meadow, but it is a wide, shallow river moving very slowly.' },

  { id: 'no-see-ums', group: 'nature', term: 'No-see-ums', text: 'Biting bugs almost too small to see. They are worst when the air is still around sunrise and sunset. Bring bug spray.' },
  { id: 'love-bugs', group: 'nature', term: 'Lovebugs', text: 'Small black flies with a red spot behind the head that drift around in pairs, mostly in April and May and again in August and September. They do not bite, but wash them off the car the same day, because they can mark the paint.' },
  { id: 'palmetto-bug', group: 'nature', term: 'Palmetto bug', text: 'The polite name for a very big cockroach. They live outdoors in the warm climate and sometimes wander in, even at good hotels.' },
  { id: 'skunk-ape', group: 'nature', term: 'Skunk ape', text: 'The Everglades version of Bigfoot, named for its bad smell. Nobody has proved it exists, but its "research headquarters" and gift shop are in Ochopee on the Tamiami Trail.' },
  { id: 'red-tide', group: 'nature', term: 'Red tide', text: 'A natural algae bloom in the Gulf that can kill fish and make people cough. Check the beach report before you drive over.' },
  { id: 'gator', group: 'nature', term: 'Gator', text: 'An alligator. Any pond, canal or golf course lake can have one. Keep well back, keep dogs away and never feed them.' },
  { id: 'chickee', group: 'nature', term: 'Chickee', say: 'chih-KEE', text: 'An open-sided hut with a palm-leaf roof, a Seminole and Miccosukee design. Many beach and waterfront bars sit under one.' },

  { id: 'beach-end', group: 'beach', term: 'Beach end', text: 'The spot where a Naples avenue stops at the sand. That is how locals give directions: "Meet us at the 8th Avenue South beach end."' },
  { id: 'stingray-shuffle', group: 'beach', term: 'Stingray shuffle', text: 'Sliding your feet along the sand as you wade in. Stingrays feel it and swim away before you step on one.' },
  { id: 'sanibel-stoop', group: 'beach', term: 'Sanibel stoop', text: 'The bent-over walk of someone looking for shells. On Captiva it is called the Captiva crouch.' },
  { id: 'green-flash', group: 'beach', term: 'Green flash', text: 'A split second of green light as the sun drops into the Gulf on a very clear evening. Many people wait years to see it.' },
  { id: 'no-wake', group: 'beach', term: 'No wake', text: 'Go so slowly that your boat makes no waves. Signs mark these zones, often to protect manatees.' },
  { id: 'backcountry', group: 'beach', term: 'Backcountry', text: 'The sheltered bays, creeks and mangrove islands behind the coast, such as the Ten Thousand Islands. Calm water, good fishing and easy to get lost in, so go with a guide the first time.' },
  { id: 'flats', group: 'beach', term: 'Flats', text: 'Wide areas of very shallow water over sand, mud or grass. Good for redfish and trout, bad for propellers. Going over them at low tide can leave you stuck.' },
  { id: 'oyster-bar', group: 'beach', term: 'Oyster bar', text: 'On land, a place to eat. On the water, a ridge of razor-sharp shells that can cut feet and damage a boat. Fish love it, so anglers do too.' },
  { id: 'pass', group: 'beach', term: 'Pass', text: 'A channel between islands that joins the bay to the Gulf, like Gordon Pass or Wiggins Pass. The current can be strong, so do not swim there.' },
  { id: 'slot', group: 'beach', term: 'Slot', text: 'The size range a fish must be to keep it. Too small or too big, and it goes back in the water.' },
  { id: 'slam', group: 'beach', term: 'Slam', text: 'Catching a set of different fish in one day, usually snook, redfish and trout. Add a tarpon and it is a grand slam.' },

  { id: 'stone-crab-season', group: 'food', term: 'Stone crab season', text: 'October 15 to May 1, when fresh claws are on the menu. Fishermen take a claw and put the crab back, and the claw grows again.' },
  { id: 'pub-sub', group: 'food', term: 'Pub Sub', text: 'A made-to-order sandwich from the deli at Publix, the local supermarket. A classic cheap beach lunch.' },
  { id: 'square-grouper', group: 'food', term: 'Square grouper', text: 'Not a fish. It is the old joke name for bales of marijuana that smugglers dropped in the Gulf. Read the whole story in our history section.' },
];
