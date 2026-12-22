// Where visitors can park, checked against official pages on Dec 22, 2026.
// Prices change: re-check these before each season and update PARKING_CHECKED.
// - City meters, metered and permit-only beach ends, fine:
//   https://www.naplesgov.com/finance/page/beach-parking-information
// - County $10 a day: https://colliercountyfl.qscend.com/311/knowledgebase/article/465
// - One county payment covers the day, pay by phone:
//   https://colliercountyfl.qscend.com/311/knowledgebase/article/166487
// - Delnor-Wiggins: https://www.floridastateparks.org/parks-and-trails/delnor-wiggins-pass-state-park
// - Restrooms: https://www.paradisecoast.com/article/guide-parking-amenities-experiences-paradise-coast-beaches
// - Downtown garages: https://naplesplayers.org/your-visit/ and https://www.naplesgov.com/cra/page/cra-projects
//   The city does not publish garage rates, so the screen says to check the sign.
// - City Dock: the dock's FAQ on naplesgov.com
export const PARKING_CHECKED = '2026-12-22';

export type ParkingGroup = 'downtown' | 'cityBeach' | 'countyBeach';

export interface ParkingSpot {
  id: string;
  group: ParkingGroup;
  name: string;
  price: string;
  free?: boolean;
  text: string;
  /** Left out when no official page says either way. */
  restrooms?: boolean;
  mapQuery: string;
}

export const PARKING_GROUPS: ParkingGroup[] = ['downtown', 'cityBeach', 'countyBeach'];

export const PARKING: ParkingSpot[] = [
  {
    id: 'garage-4th',
    group: 'downtown',
    name: '8th Street garage at 4th Avenue South',
    price: 'Free',
    free: true,
    text: 'The closest garage to the middle of Fifth Avenue South. Enter from 8th Street South or 4th Avenue South.',
    mapQuery: '400 8th Street South, Naples, FL 34102',
  },
  {
    id: 'garage-6th',
    group: 'downtown',
    name: '8th Street garage at 6th Avenue South',
    price: 'Free',
    free: true,
    text: 'One block south of Fifth Avenue South, near Cambier Park. A good second try when the 4th Avenue garage is full.',
    mapQuery: 'Parking garage, 8th Street South and 6th Avenue South, Naples, FL 34102',
  },
  {
    id: 'garage-1st',
    group: 'downtown',
    name: '1st Avenue South garage',
    price: 'Free',
    free: true,
    text: 'The newest city garage, opened in 2025 across from Gulfshore Playhouse. Best for the Design District. Enter from 1st Avenue South or 12th Street South.',
    mapQuery: '100 Goodlette-Frank Road South, Naples, FL 34102',
  },
  {
    id: 'city-dock',
    group: 'downtown',
    name: 'City Dock and Crayton Cove',
    price: 'Free',
    free: true,
    text: 'Free unless a sign says otherwise. The overflow lot is at 8th Street South and Broad Avenue South.',
    mapQuery: '8th Street South and Broad Avenue South, Naples, FL 34102',
  },
  {
    id: 'lowdermilk',
    group: 'cityBeach',
    name: 'Lowdermilk Park',
    price: '$6 an hour',
    text: 'A beach park with showers and a snack bar. Open 5 am to 11 pm.',
    restrooms: true,
    mapQuery: '1301 Gulf Shore Blvd North, Naples, FL 34102',
  },
  {
    id: 'pier',
    group: 'cityBeach',
    name: 'Naples Pier, 12th Avenue South',
    price: '$5 an hour',
    text: 'The pier is closed while it is rebuilt, and its lot has only limited parking. Try 13th or 14th Avenue South instead.',
    restrooms: true,
    mapQuery: 'Naples Pier, 25 12th Avenue South, Naples, FL 34102',
  },
  {
    id: 'beach-ends-south',
    group: 'cityBeach',
    name: 'Old Naples beach ends',
    price: '$5 an hour',
    text: 'Visitors can use the metered spaces at 5th, 8th, 13th and 14th Avenues South, and on Broad Avenue South. Most other avenues are for permit holders only.',
    mapQuery: '8th Avenue South Beach Access, Naples, FL 34102',
  },
  {
    id: 'beach-ends-north',
    group: 'cityBeach',
    name: 'Beach ends north of downtown',
    price: '$5 an hour',
    text: 'Visitors can use the metered spaces at 8th Avenue North, Via Miramar, Vedado Way, Horizon Way and Seagate Drive.',
    mapQuery: 'Horizon Way Beach Access, Naples, FL 34103',
  },
  {
    id: 'vanderbilt',
    group: 'countyBeach',
    name: 'Vanderbilt Beach garage',
    price: '$10 a day',
    text: 'The garage is a short walk from the sand and fills quickly in season.',
    restrooms: true,
    mapQuery: 'Vanderbilt Beach Parking Garage, Vanderbilt Beach Road, Naples, FL 34108',
  },
  {
    id: 'clam-pass',
    group: 'countyBeach',
    name: 'Clam Pass Park',
    price: '$10 a day',
    text: 'Walk the three-quarter-mile boardwalk to the beach, or take the free tram.',
    restrooms: true,
    mapQuery: 'Clam Pass Park, 465 Seagate Drive, Naples, FL 34103',
  },
  {
    id: 'conner',
    group: 'countyBeach',
    name: 'Conner Park',
    price: '$10 a day',
    text: 'About 158 spaces, a walk from the beach near Delnor-Wiggins. A good backup when Vanderbilt is full.',
    mapQuery: 'Conner Park, 111th Avenue North, Naples, FL 34108',
  },
  {
    id: 'delnor-wiggins',
    group: 'countyBeach',
    name: 'Delnor-Wiggins Pass State Park',
    price: '$6 per car',
    text: 'A state park with its own fee, so a county payment does not count here. Open 8 am to sunset. The restrooms are temporary and there is no drinking water.',
    restrooms: true,
    mapQuery: 'Delnor-Wiggins Pass State Park, Naples, FL',
  },
  {
    id: 'barefoot',
    group: 'countyBeach',
    name: 'Barefoot Beach Preserve',
    price: '$10 a day',
    text: 'The northernmost beach, with a one-mile nature trail. The restrooms are portable.',
    restrooms: true,
    mapQuery: 'Barefoot Beach Preserve County Park, Bonita Springs, FL',
  },
  {
    id: 'tigertail',
    group: 'countyBeach',
    name: 'Tigertail Beach, Marco Island',
    price: '$10 a day',
    text: 'About 200 spaces, one of the bigger beach lots.',
    restrooms: true,
    mapQuery: '480 Hernando Drive, Marco Island, FL 34145',
  },
  {
    id: 'south-marco',
    group: 'countyBeach',
    name: 'South Marco Beach',
    price: '$10 a day',
    text: 'About 70 spaces at Swallow Avenue, open sunrise to sunset.',
    restrooms: true,
    mapQuery: 'South Marco Beach Access, Swallow Avenue, Marco Island, FL 34145',
  },
];
