import type { ImageSourcePropType } from 'react-native';

// Photos for the guide and history, keyed by the history entry id
// (src/data/history.ts) or the place id (src/data/visitorGuide.ts).
// Put the image file in assets/photos/ and add a line here, e.g.
//   collier: { source: require('../../assets/photos/collier.jpg'), credit: 'Photo: Michael Brauer' },
// Entries without a photo simply show no image.

export interface Photo {
  source: ImageSourcePropType;
  /** Shown under the photo, e.g. "Photo: State Archives of Florida" */
  credit?: string;
}

export const PHOTOS: Record<string, Photo> = {};
