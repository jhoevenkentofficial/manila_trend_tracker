import { EDITORIAL_IMAGES, type EditorialImageAsset } from './siteConfig';

export type CategorySlug =
  | 'fashion'
  | 'lifestyle'
  | 'culture'
  | 'food-and-places'
  | 'creative-people'
  | 'events';

export interface EditorialCategory {
  slug: CategorySlug;
  name: string;
  shortDescription: string;
  coverImage: EditorialImageAsset;
}

export const CATEGORIES: EditorialCategory[] = [
  {
    slug: 'fashion',
    name: 'Fashion',
    shortDescription: 'Tailoring, street dressing, and contemporary Filipino silhouettes.',
    coverImage: EDITORIAL_IMAGES.streetStyle,
  },
  {
    slug: 'culture',
    name: 'Culture',
    shortDescription: 'Visual arts, independent spaces, and the ideas reshaping the metro.',
    coverImage: EDITORIAL_IMAGES.featuredGallery,
  },
  {
    slug: 'lifestyle',
    name: 'Lifestyle',
    shortDescription: 'Slow mornings, listening rooms, and urban rituals across districts.',
    coverImage: EDITORIAL_IMAGES.cityExperience,
  },
  {
    slug: 'creative-people',
    name: 'Creative People',
    shortDescription: 'Studios, ateliers, and the emerging voices shaping Manila.',
    coverImage: EDITORIAL_IMAGES.creativeCulture,
  },
  {
    slug: 'food-and-places',
    name: 'Food and Places',
    shortDescription: 'Neighborhood tables, coffee counters, and architectural corners.',
    coverImage: EDITORIAL_IMAGES.visualStoryManila,
  },
  {
    slug: 'events',
    name: 'Events',
    shortDescription: 'Exhibitions, trunk shows, and cultural gatherings on the calendar.',
    coverImage: EDITORIAL_IMAGES.heroPlaza,
  },
];
