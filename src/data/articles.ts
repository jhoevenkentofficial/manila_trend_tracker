import type { CategorySlug } from './categories';
import { EDITORIAL_IMAGES, type EditorialImageAsset } from './siteConfig';

export interface ArticleBlock {
  type: 'paragraph' | 'subheading' | 'pullquote' | 'image';
  text?: string;
  image?: EditorialImageAsset;
}

export interface EditorialArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: CategorySlug;
  categoryLabel: string;
  editionNote: string;
  publishedLabel: string;
  readingTime: string;
  isFeatured?: boolean;
  isLatest?: boolean;
  layoutHint: 'portrait' | 'landscape';
  coverImage: EditorialImageAsset;
  seo: {
    title: string;
    description: string;
  };
  body: ArticleBlock[];
}

export const ARTICLES: EditorialArticle[] = [
  {
    id: 'story-manila-lens',
    slug: 'manila-through-a-different-lens',
    title: 'Manila Through a Different Lens.',
    subtitle: 'Architecture, warm light, and the visual quiet emerging between districts.',
    excerpt:
      'A provisional curatorial essay looking at how Manila’s modernist stone, humid afternoon light, and understated silhouettes are defining a new editorial language.',
    category: 'culture',
    categoryLabel: 'Culture',
    editionNote: 'Provisional Design-Preview Feature',
    publishedLabel: 'Preview Edition',
    readingTime: '4 min read',
    isFeatured: true,
    isLatest: false,
    layoutHint: 'landscape',
    coverImage: EDITORIAL_IMAGES.featuredGallery,
    seo: {
      title: 'Manila Through a Different Lens | Manila Trend Trackers',
      description:
        'A provisional editorial feature exploring Manila architecture, visual storytelling, and contemporary creative style.',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Step away from the rush of the avenues and Manila reveals a slower geometry. Sunlight cuts across travertine walls in Makati, softens older stone facades along the river, and turns everyday corners into quiet frames of texture and shadow.',
      },
      {
        type: 'paragraph',
        text: 'This provisional feature previews how Manila Trend Trackers approaches visual storytelling—not as fleeting commentary, but as a considered study of space, proportion, and atmosphere. Every frame asks what endures once the noise settles.',
      },
      {
        type: 'pullquote',
        text: '“To observe Manila closely is to notice how light negotiates between heritage concrete and contemporary restraint.”',
      },
      {
        type: 'subheading',
        text: 'Proportion, Material, and Pace',
      },
      {
        type: 'image',
        image: EDITORIAL_IMAGES.visualStoryManila,
      },
      {
        type: 'paragraph',
        text: 'Across galleries, neighborhood studios, and afternoon walkways, a shared sensibility is taking hold: lighter fabrics suited to the climate, natural textures left unpolished, and gatherings built around conversation rather than spectacle.',
      },
      {
        type: 'paragraph',
        text: 'Note: This article serves as provisional design-preview copy for Manila Trend Trackers and is intended to be replaced with commissioned editorial reporting prior to public launch.',
      },
    ],
  },
  {
    id: 'story-street-style',
    slug: 'the-new-face-of-manila-street-style',
    title: 'The New Face of Manila Street Style',
    subtitle: 'Relaxed tailoring, archival silhouettes, and dressing for dusk along Escolta.',
    excerpt:
      'A preview look at how Manila’s younger dressers pair breathable tailoring with heritage streetscapes, prioritizing silhouette and ease over loud logos.',
    category: 'fashion',
    categoryLabel: 'Fashion',
    editionNote: 'Provisional Design-Preview Story 01',
    publishedLabel: 'Preview Draft · 01',
    readingTime: '5 min read',
    isFeatured: false,
    isLatest: true,
    layoutHint: 'portrait',
    coverImage: EDITORIAL_IMAGES.streetStyle,
    seo: {
      title: 'The New Face of Manila Street Style | Manila Trend Trackers',
      description:
        'Explore the provisional editorial preview on Manila street style, relaxed tailoring, and contemporary city silhouettes.',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Street style in Manila has shifted away from rigid seasonal mimicry toward something unmistakably suited to the city itself. Unlined blazers, crisp ivory poplin, and fluid trousers move effortlessly from studio afternoons into warm twilight streets.',
      },
      {
        type: 'paragraph',
        text: 'Rather than chasing excess, today’s visual language favors considered restraint. Monochrome layers, vintage leather accents, and breathable weaves speak to an audience fluent in global design yet anchored in local rhythm.',
      },
      {
        type: 'pullquote',
        text: '“The sharpest silhouettes in the city right now are the ones that leave room for air, movement, and character.”',
      },
      {
        type: 'subheading',
        text: 'Dressing Against Heritage Architecture',
      },
      {
        type: 'image',
        image: EDITORIAL_IMAGES.heroPlaza,
      },
      {
        type: 'paragraph',
        text: 'Set against weathered art deco stonework and sunlit limestone plazas, understated tailoring takes on renewed presence. Contrast comes from texture—matte wool beside raw concrete, warm ivory against dusk shadows.',
      },
      {
        type: 'paragraph',
        text: 'Editor’s note: All copy and photography in this preview story are provisional placeholders prepared for design review.',
      },
    ],
  },
  {
    id: 'story-creative-culture',
    slug: 'inside-manilas-creative-culture',
    title: "Inside Manila's Creative Culture",
    subtitle: 'Listening rooms, independent print shelves, and studios built for lingering.',
    excerpt:
      'Step inside the intimate rooms where vinyl, ceramic craft, and architecture monographs shape Manila’s unhurried creative community.',
    category: 'creative-people',
    categoryLabel: 'Creative People',
    editionNote: 'Provisional Design-Preview Story 02',
    publishedLabel: 'Preview Draft · 02',
    readingTime: '4 min read',
    isFeatured: false,
    isLatest: true,
    layoutHint: 'landscape',
    coverImage: EDITORIAL_IMAGES.creativeCulture,
    seo: {
      title: "Inside Manila's Creative Culture | Manila Trend Trackers",
      description:
        'A provisional editorial story examining independent art spaces, listening rooms, and Manila creative communities.',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Behind unassuming facades and wooden jalousie windows, a quieter creative infrastructure is thriving across the metro. Small tables hold curated design monographs beside hand-thrown stoneware, while analog records set an unhurried tempo.',
      },
      {
        type: 'paragraph',
        text: 'These rooms do not operate like conventional venues. They blur the line between studio, library, and salon—places where visual artists, stylists, and independent thinkers cross paths without formality.',
      },
      {
        type: 'pullquote',
        text: '“Community here grows around shared curiosity: a record sleeve passed across a teak table, a book left open to the right page.”',
      },
      {
        type: 'subheading',
        text: 'Spaces Designed for Dialogue',
      },
      {
        type: 'image',
        image: EDITORIAL_IMAGES.featuredGallery,
      },
      {
        type: 'paragraph',
        text: 'By stripping away visual clutter, these independent hubs allow tactile materials—timber, paper, clay, and natural light—to frame the conversation.',
      },
      {
        type: 'paragraph',
        text: 'Editor’s note: This draft story is provisional preview material and does not represent verified reporting of a specific named venue.',
      },
    ],
  },
  {
    id: 'story-city-experience',
    slug: 'a-different-way-to-experience-the-city',
    title: 'A Different Way to Experience the City',
    subtitle: 'Walking Manila between old stone arches and contemporary bay horizons.',
    excerpt:
      'From late-afternoon coffee counters to twilight walks through Intramuros, discovering a calmer cadence inside the metropolis.',
    category: 'lifestyle',
    categoryLabel: 'Lifestyle',
    editionNote: 'Provisional Design-Preview Story 03',
    publishedLabel: 'Preview Draft · 03',
    readingTime: '5 min read',
    isFeatured: false,
    isLatest: true,
    layoutHint: 'portrait',
    coverImage: EDITORIAL_IMAGES.cityExperience,
    seo: {
      title: 'A Different Way to Experience the City | Manila Trend Trackers',
      description:
        'Provisional lifestyle perspective on experiencing Manila at a slower, more observant pace across historic and modern districts.',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Manila is often described by its speed, yet the city rewards anyone willing to slow their stride at dusk. Crossing from historic stone archways toward the open water brings centuries of urban layers into a single frame.',
      },
      {
        type: 'paragraph',
        text: 'To experience the city differently is to choose side streets over main thoroughfares, notice how amber streetlamps reflect off rain-cooled cobblestones, and treat routine errands as moments of observation.',
      },
      {
        type: 'pullquote',
        text: '“Between heritage walls and distant glass towers, Manila reveals a rare kind of stillness at the edge of evening.”',
      },
      {
        type: 'subheading',
        text: 'Mapping Everyday Rituals',
      },
      {
        type: 'image',
        image: EDITORIAL_IMAGES.visualStoryManila,
      },
      {
        type: 'paragraph',
        text: 'Whether pausing on a concrete balcony framed by tropical palms or lingering over an unhurried dinner in a quiet courtyard, the contemporary lifestyle emerging here values presence over pace.',
      },
      {
        type: 'paragraph',
        text: 'Editor’s note: Provisional design-preview essay prepared to demonstrate article typography, image pacing, and reading flow.',
      },
    ],
  },
];
