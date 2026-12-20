// "A Short History of Naples" (paid guide). Starter text, December 2026.

export interface HistoryEntry {
  when: string;
  title: string;
  text: string;
}

export const HISTORY_INTRO =
  'Naples went from a remote fishing outpost to one of the wealthiest towns in America in about a century. Here is the story in a few minutes.';

export const HISTORY: HistoryEntry[] = [
  {
    when: 'Before 1700s',
    title: 'The Calusa',
    text: 'For centuries the Calusa people ruled Southwest Florida from shell-mound towns along the coast, living off the rich estuaries instead of farming. Their shell mounds can still be seen in the Ten Thousand Islands.',
  },
  {
    when: '1880s',
    title: 'A town is born',
    text: 'In 1886 Kentucky investors, including newspaper publisher Walter Haldeman, founded Naples as a winter resort. Promoters compared the bay to the Bay of Naples in Italy, and the name stuck.',
  },
  {
    when: '1888',
    title: 'The pier',
    text: 'The first Naples Pier was built so steamships could bring guests and supplies, since there were no roads in. It has been destroyed and rebuilt several times since, most recently after Hurricane Ian in 2022.',
  },
  {
    when: '1920s',
    title: 'Barron Collier and the Trail',
    text: 'Advertising millionaire Barron Collier bought huge tracts of land, and Collier County was created in 1923. The Tamiami Trail (US-41) opened in 1928, linking Tampa and Miami across the swamp, and the railroad reached Naples in 1927.',
  },
  {
    when: '1940s to 1960s',
    title: 'From hideaway to city',
    text: 'Naples became a city in 1949. Hurricane Donna hit hard in 1960, but the town rebuilt, and air conditioning and new roads brought a wave of winter residents.',
  },
  {
    when: 'Today',
    title: 'Paradise Coast',
    text: 'Naples is now known for its beaches, golf, fine dining and art, while the Estates, Immokalee and Everglades City keep the old working Florida alive. Many of the people in our Neighbors groups have watched it all change over 30 years or more.',
  },
];
