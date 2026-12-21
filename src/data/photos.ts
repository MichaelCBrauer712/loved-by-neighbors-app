import type { ImageSourcePropType } from 'react-native';

// Photos for the guide and history, keyed by the history entry id
// (src/data/history.ts), the place id (src/data/visitorGuide.ts), the tour id,
// a tour stop as `<tour id>-<stop number>`, a tip as `tip-<tip id>`, a fish as
// `fish-<fish id>`, or a guide section header as `section-<section id>`.
// Put the image file in assets/photos/ and add a line here, e.g.
//   collier: { source: require('../../assets/photos/collier.jpg'), credit: 'Photo: Michael Brauer' },
// Entries without a photo simply show no image.

export interface Photo {
  source: ImageSourcePropType;
  /** Shown under the photo, e.g. "Photo: State Archives of Florida" */
  credit?: string;
  /** 'contain' shows the whole picture (fish drawings); default crops to fill */
  fit?: 'contain';
}

export const PHOTOS: Record<string, Photo> = {};
