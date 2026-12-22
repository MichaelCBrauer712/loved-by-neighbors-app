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
  name: string;
  who: string;
  whoDe: string;
  town: 'Naples' | 'Marco Island';
  /** true = lived here in the past (or has died) */
  past?: boolean;
  partTime?: boolean;
  sources: FamousSource[];
}

export const FAMOUS: FamousNeighbor[] = [
  { name: 'Judge Judy Sheindlin', who: 'TV judge', whoDe: 'TV-Richterin', town: 'Naples', partTime: true, sources: ['pc', 'ndn'] },
  { name: 'Bob Seger', who: 'Rock singer', whoDe: 'Rocksänger', town: 'Naples', partTime: true, sources: ['pc', 'ndn'] },
  { name: 'Janet Evanovich', who: 'Bestselling novelist', whoDe: 'Bestsellerautorin', town: 'Naples', sources: ['pc', 'ndn'] },
  { name: 'Larry Bird', who: 'NBA legend', whoDe: 'NBA-Legende', town: 'Naples', sources: ['pc'] },
  { name: 'Alex Lifeson', who: 'Guitarist of Rush', whoDe: 'Gitarrist von Rush', town: 'Naples', sources: ['pc'] },
  { name: 'Ted Nugent', who: 'Rock guitarist', whoDe: 'Rockgitarrist', town: 'Naples', partTime: true, sources: ['ndn'] },
  { name: 'Mike Ditka', who: 'NFL coach and Hall of Famer', whoDe: 'NFL-Trainer, Hall of Fame', town: 'Naples', partTime: true, sources: ['pc'] },
  { name: 'Mary Carillo', who: 'Tennis player and sports broadcaster', whoDe: 'Tennisspielerin und Sportkommentatorin', town: 'Naples', partTime: true, sources: ['pc'] },
  { name: 'Robin Cook', who: 'Novelist (Coma)', whoDe: 'Romanautor („Coma“)', town: 'Naples', partTime: true, sources: ['pc'] },
  { name: 'Sean Hannity', who: 'TV and radio host', whoDe: 'TV- und Radiomoderator', town: 'Naples', sources: ['pc'] },
  { name: 'Newt Gingrich', who: 'Former Speaker of the U.S. House', whoDe: 'Ehemaliger Sprecher des US-Repräsentantenhauses', town: 'Naples', sources: ['ndn'] },
  { name: 'Rick Scott', who: 'U.S. senator and former Florida governor', whoDe: 'US-Senator und ehemaliger Gouverneur von Florida', town: 'Naples', sources: ['pc'] },
  { name: 'Tom Golisano', who: 'Founder of Paychex', whoDe: 'Gründer von Paychex', town: 'Naples', sources: ['pc'] },
  { name: 'Richard Schulze', who: 'Founder of Best Buy', whoDe: 'Gründer von Best Buy', town: 'Naples', sources: ['pc'] },
  { name: 'John Boehner', who: 'Former Speaker of the U.S. House', whoDe: 'Ehemaliger Sprecher des US-Repräsentantenhauses', town: 'Marco Island', sources: ['ndn'] },
  { name: 'Duane “Dog” Chapman', who: 'TV bounty hunter', whoDe: 'TV-Kopfgeldjäger', town: 'Marco Island', sources: ['ndn'] },
  { name: 'Donna Summer', who: 'Singer, the Queen of Disco (died 2012)', whoDe: 'Sängerin, die Queen of Disco (gest. 2012)', town: 'Naples', past: true, sources: ['pc'] },
  { name: 'Robert Ludlum', who: 'Author of the Bourne novels (died 2001)', whoDe: 'Autor der Bourne-Romane (gest. 2001)', town: 'Naples', past: true, sources: ['pc'] },
  { name: 'Earl Morrall', who: 'Miami Dolphins quarterback (died 2014)', whoDe: 'Quarterback der Miami Dolphins (gest. 2014)', town: 'Naples', past: true, sources: ['pc'] },
  { name: 'Gene Sarazen', who: 'Golf legend (died 1999)', whoDe: 'Golflegende (gest. 1999)', town: 'Marco Island', past: true, sources: ['pc'] },
];
