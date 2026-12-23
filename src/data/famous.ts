// Famous Neighbors: well-known people who have called Naples or Marco Island
// home, full- or part-time, as reported by the local tourism office and press.
// Town only, on purpose: no streets, neighborhoods or "where to spot them" tips.

export const FAMOUS_SOURCES = {
  pc: {
    name: 'Paradise Coast (Naples, Marco Island & Everglades tourism office)',
    url: 'https://www.paradisecoast.com/Articles/Celebrities-Find-Their-Own-Paradise-in-Naples-Marco-Island',
  },
  ndn: {
    name: 'Naples Daily News, via Yahoo',
    url: 'https://www.yahoo.com/entertainment/judge-judy-bob-seger-newt-092830814.html',
  },
} as const;

export type FamousSource = keyof typeof FAMOUS_SOURCES;

export interface FamousNeighbor {
  /** Set on the published list; the bundled list is keyed by name. */
  id?: string;
  name: string;
  who: string;
  whoDe: string;
  /** A short paragraph on their career and what they're known for. No private life. */
  bio: string;
  bioDe: string;
  town: 'Naples' | 'Marco Island';
  /** true = lived here in the past (or has died) */
  past?: boolean;
  partTime?: boolean;
  sources: FamousSource[];
  /** Another source, for people added later on the editing page */
  source?: { name: string; url?: string };
}

export const FAMOUS: FamousNeighbor[] = [
  { name: 'Judge Judy Sheindlin', bio: 'A former New York family court judge who became TV’s best-known judge. Her courtroom show Judge Judy ran for 25 seasons, from 1996 to 2021, and she followed it with Judy Justice.', bioDe: 'Eine frühere Familienrichterin aus New York, die zur bekanntesten Richterin im Fernsehen wurde. Ihre Gerichtsshow Judge Judy lief 25 Staffeln lang, von 1996 bis 2021, danach folgte Judy Justice.', who: 'TV judge', whoDe: 'TV-Richterin', town: 'Naples', partTime: true, sources: ['pc', 'ndn'] },
  { name: 'Bob Seger', bio: 'The Detroit rocker behind Night Moves, Turn the Page and Old Time Rock and Roll, with his Silver Bullet Band. He was inducted into the Rock and Roll Hall of Fame in 2004.', bioDe: 'Der Rocker aus Detroit hinter Night Moves, Turn the Page und Old Time Rock and Roll, mit seiner Silver Bullet Band. 2004 kam er in die Rock and Roll Hall of Fame.', who: 'Rock singer', whoDe: 'Rocksänger', town: 'Naples', partTime: true, sources: ['pc', 'ndn'] },
  { name: 'Janet Evanovich', bio: 'Author of the Stephanie Plum mysteries about a bumbling bounty hunter from New Jersey, which began with One for the Money in 1994 and became one of America’s best-selling crime series.', bioDe: 'Autorin der Stephanie-Plum-Krimis über eine chaotische Kopfgeldjägerin aus New Jersey. Die Reihe begann 1994 mit One for the Money und gehört zu den meistverkauften Krimiserien der USA.', who: 'Bestselling novelist', whoDe: 'Bestsellerautorin', town: 'Naples', sources: ['pc', 'ndn'] },
  { name: 'Larry Bird', bio: 'The Boston Celtics great of the 1980s, with three NBA titles and three MVP awards in a row. He played on the 1992 Olympic Dream Team and later coached and ran the Indiana Pacers.', bioDe: 'Die Legende der Boston Celtics in den 1980er-Jahren, mit drei NBA-Titeln und drei MVP-Auszeichnungen in Folge. Er spielte 1992 im olympischen Dream Team und war später Trainer und Manager der Indiana Pacers.', who: 'NBA legend', whoDe: 'NBA-Legende', town: 'Naples', sources: ['pc'] },
  { name: 'Alex Lifeson', bio: 'Guitarist and co-founder of the Canadian rock band Rush, formed in 1968. Rush entered the Rock and Roll Hall of Fame in 2013, and in 2026 the band went back on tour for the first time in ten years.', bioDe: 'Gitarrist und Mitgründer der kanadischen Rockband Rush, gegründet 1968. Rush kam 2013 in die Rock and Roll Hall of Fame und ging 2026 zum ersten Mal seit zehn Jahren wieder auf Tour.', who: 'Guitarist of Rush', whoDe: 'Gitarrist von Rush', town: 'Naples', sources: ['pc'] },
  { name: 'Ted Nugent', bio: 'A Detroit hard-rock guitarist who first made his name with the Amboy Dukes in the 1960s, then went solo with hits such as Cat Scratch Fever and Stranglehold.', bioDe: 'Ein Hardrock-Gitarrist aus Detroit, der in den 1960er-Jahren mit den Amboy Dukes bekannt wurde und dann solo Hits wie Cat Scratch Fever und Stranglehold hatte.', who: 'Rock guitarist', whoDe: 'Rockgitarrist', town: 'Naples', partTime: true, sources: ['ndn'] },
  { name: 'Mike Ditka', bio: 'A Hall of Fame tight end for the Chicago Bears who later coached them to their Super Bowl win in January 1986.', bioDe: 'Ein Tight End der Chicago Bears in der Hall of Fame, der das Team später als Trainer im Januar 1986 zum Super-Bowl-Sieg führte.', who: 'NFL coach and Hall of Famer', whoDe: 'NFL-Trainer, Hall of Fame', town: 'Naples', partTime: true, sources: ['pc'] },
  { name: 'Mary Carillo', bio: 'A former pro tennis player who won the 1977 French Open mixed doubles with John McEnroe, then spent decades as a tennis and Olympics broadcaster.', bioDe: 'Eine frühere Tennisprofi, die 1977 mit John McEnroe das Mixed bei den French Open gewann und danach jahrzehntelang Tennis und Olympische Spiele kommentierte.', who: 'Tennis player and sports broadcaster', whoDe: 'Tennisspielerin und Sportkommentatorin', town: 'Naples', partTime: true, sources: ['pc'] },
  { name: 'Robin Cook', bio: 'A doctor turned novelist who made the medical thriller popular with Coma in 1977, which became a hit film the next year. He has written dozens of thrillers since.', bioDe: 'Ein Arzt, der Schriftsteller wurde und mit Coma (1977) den Medizinthriller populär machte; im Jahr darauf wurde das Buch ein erfolgreicher Film. Seitdem hat er Dutzende Thriller geschrieben.', who: 'Novelist (Coma)', whoDe: 'Romanautor („Coma“)', town: 'Naples', partTime: true, sources: ['pc'] },
  { name: 'Newt Gingrich', bio: 'A Georgia congressman who led the 1994 Republican “Contract with America” and was Speaker of the House from 1995 to 1999. He ran for president in 2012.', bioDe: 'Ein Kongressabgeordneter aus Georgia, der 1994 den republikanischen „Contract with America“ anführte und von 1995 bis 1999 Sprecher des Repräsentantenhauses war. 2012 kandidierte er für das Präsidentenamt.', who: 'Former Speaker of the U.S. House', whoDe: 'Ehemaliger Sprecher des US-Repräsentantenhauses', town: 'Naples', sources: ['ndn'] },
  { name: 'Rick Scott', bio: 'A businessman who was governor of Florida from 2011 to 2019 and has been one of Florida’s U.S. senators since 2019.', bioDe: 'Ein Unternehmer, der von 2011 bis 2019 Gouverneur von Florida war und seit 2019 einer der beiden US-Senatoren Floridas ist.', who: 'U.S. senator and former Florida governor', whoDe: 'US-Senator und ehemaliger Gouverneur von Florida', town: 'Naples', sources: ['pc'] },
  { name: 'Tom Golisano', bio: 'Started the payroll company Paychex in Rochester, New York, in 1971 and built it into a national business. He is also a major giver to children’s hospitals, including one in Fort Myers that carries his name.', bioDe: 'Gründete 1971 in Rochester, New York, das Lohnabrechnungsunternehmen Paychex und machte es landesweit groß. Er spendet viel an Kinderkliniken, darunter eine in Fort Myers, die seinen Namen trägt.', who: 'Founder of Paychex', whoDe: 'Gründer von Paychex', town: 'Naples', sources: ['pc'] },
  { name: 'Richard Schulze', bio: 'Opened a small stereo shop called Sound of Music in St. Paul, Minnesota, in 1966. It grew into Best Buy, the electronics chain.', bioDe: 'Eröffnete 1966 in St. Paul, Minnesota, einen kleinen Stereoladen namens Sound of Music. Daraus wurde die Elektronikkette Best Buy.', who: 'Founder of Best Buy', whoDe: 'Gründer von Best Buy', town: 'Naples', sources: ['pc'] },
  { name: 'John Boehner', bio: 'An Ohio congressman for 25 years who was Speaker of the U.S. House from 2011 to 2015.', bioDe: 'Ein Kongressabgeordneter aus Ohio, 25 Jahre im Amt, und von 2011 bis 2015 Sprecher des US-Repräsentantenhauses.', who: 'Former Speaker of the U.S. House', whoDe: 'Ehemaliger Sprecher des US-Repräsentantenhauses', town: 'Marco Island', sources: ['ndn'] },
  { name: 'Duane “Dog” Chapman', bio: 'A bail bondsman and bounty hunter who became a TV star with the reality show Dog the Bounty Hunter, which ran from 2004 to 2012.', bioDe: 'Ein Kautionsagent und Kopfgeldjäger, der mit der Reality-Show Dog the Bounty Hunter (2004 bis 2012) zum Fernsehstar wurde.', who: 'TV bounty hunter', whoDe: 'TV-Kopfgeldjäger', town: 'Marco Island', sources: ['ndn'] },
  { name: 'Donna Summer', bio: 'The Queen of Disco, with hits such as I Feel Love, Hot Stuff and Last Dance. She won five Grammys and was inducted into the Rock and Roll Hall of Fame in 2013.', bioDe: 'Die Queen of Disco, mit Hits wie I Feel Love, Hot Stuff und Last Dance. Sie gewann fünf Grammys und kam 2013 in die Rock and Roll Hall of Fame.', who: 'Singer, the Queen of Disco (died 2012)', whoDe: 'Sängerin, die Queen of Disco (gest. 2012)', town: 'Naples', past: true, sources: ['pc'] },
  { name: 'Robert Ludlum', bio: 'The spy novelist who created Jason Bourne in The Bourne Identity in 1980. His more than 20 thrillers sold in the hundreds of millions.', bioDe: 'Der Autor von Spionageromanen, der 1980 mit Die Bourne Identität die Figur Jason Bourne erfand. Seine mehr als 20 Thriller verkauften sich hunderte Millionen Mal.', who: 'Author of the Bourne novels (died 2001)', whoDe: 'Autor der Bourne-Romane (gest. 2001)', town: 'Naples', past: true, sources: ['pc'] },
  { name: 'Earl Morrall', bio: 'A quarterback for 21 NFL seasons. He was the league MVP with the Baltimore Colts in 1968 and stepped in for the injured Bob Griese during the Miami Dolphins’ perfect 1972 season.', bioDe: 'Ein Quarterback, 21 Spielzeiten in der NFL. 1968 war er mit den Baltimore Colts bester Spieler der Liga, und in der perfekten Saison 1972 der Miami Dolphins sprang er für den verletzten Bob Griese ein.', who: 'Miami Dolphins quarterback (died 2014)', whoDe: 'Quarterback der Miami Dolphins (gest. 2014)', town: 'Naples', past: true, sources: ['pc'] },
  { name: 'Gene Sarazen', bio: 'One of the first golfers to win all four major championships. His 1935 Masters double eagle was called “the shot heard round the world,” and he is credited with inventing the sand wedge.', bioDe: 'Einer der ersten Golfer, die alle vier Major-Turniere gewannen. Sein Albatros beim Masters 1935 wurde „der Schuss, den die ganze Welt hörte“ genannt, und er gilt als Erfinder des Sand Wedge.', who: 'Golf legend (died 1999)', whoDe: 'Golflegende (gest. 1999)', town: 'Marco Island', past: true, sources: ['pc'] },
];
