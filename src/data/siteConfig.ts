export interface NavItem {
  label: string;
  to: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface EditorialImageAsset {
  src: string;
  alt: string;
  caption: string;
  aspectRatio: '16:9' | '4:3' | '3:4';
  isPreviewConcept: boolean;
}

export const SITE_CONFIG = {
  name: 'Manila Trend Trackers',
  wordmark: 'MANILA TREND TRACKERS',
  tagline: 'Discover What Moves Manila.',
  editorialStatement: 'The City. The Culture. The Conversation.',
  shortDescription:
    'Manila Trend Trackers explores the evolving creative landscape of Manila, discovering the people, places, ideas, and trends shaping contemporary city culture.',
  contactEmail: 'Manilatrendtracker@gmail.com',
  publicationType: 'Independent Digital Editorial & Lifestyle Publication',
  editionLabel: 'Preview Edition · Provisional Content',

  colors: {
    warmIvory: '#F5F2EB',
    softCream: '#ECE8DF',
    charcoalBlack: '#141414',
    pureWhite: '#FFFFFF',
    deepBurgundy: '#792B38',
    mutedGray: '#A5A29B',
  },

  typography: {
    displayFont: 'Bodoni Moda',
    sansFont: 'Manrope',
  },

  motion: {
    ease: [0.16, 1, 0.3, 1] as const,
    revealDuration: 0.85,
    microDuration: 0.2,
  },

  navigation: [
    { label: 'Home', to: '/' },
    { label: 'Trends', to: '/trends' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ] satisfies NavItem[],

  // Populated only once official social handles are confirmed by the client.
  socialLinks: [] as SocialLink[],

  seo: {
    defaultTitle: 'Manila Trend Trackers | Fashion, Culture & Lifestyle',
    defaultDescription:
      "Discover Manila's evolving fashion, culture, lifestyle, and creative scene through curated stories and contemporary perspectives from Manila Trend Trackers.",
    // Keep staging/preview out of search engine indexing until production domain launch.
    allowIndexing: false,
    // Set to confirmed production origin (e.g. 'https://example.com') prior to launch.
    canonicalBaseUrl: '',
    googleSiteVerification: '',
  },

  marqueeText: 'MANILA — FASHION — CULTURE — LIFESTYLE — CREATIVITY',
} as const;

export const EDITORIAL_IMAGES = {
  heroPlaza: {
    src: '/src/assets/images/hero_manila_editorial_1796657485864.jpg',
    alt: 'Editorial preview concept: young creatives in tailored warm ivory and charcoal attire walking across a sunlit Makati architectural plaza at golden hour.',
    caption: 'Preview concept visual — Golden hour across contemporary Makati plazas.',
    aspectRatio: '16:9',
    isPreviewConcept: true,
  },
  featuredGallery: {
    src: '/src/assets/images/feature_manila_lens_1796657486280.jpg',
    alt: 'Editorial preview concept: figure in structured black linen tailoring standing beside a travertine column in a sunlit Manila brutalist gallery.',
    caption: 'Preview concept visual — Natural light and brutalist stonework in Manila.',
    aspectRatio: '4:3',
    isPreviewConcept: true,
  },
  streetStyle: {
    src: '/src/assets/images/story_street_style_1796657487117.jpg',
    alt: 'Editorial preview concept: portrait of tailored charcoal street style framed by Escolta heritage art deco architecture at dusk.',
    caption: 'Preview concept visual — Evening tailoring along historic Escolta facades.',
    aspectRatio: '3:4',
    isPreviewConcept: true,
  },
  creativeCulture: {
    src: '/src/assets/images/story_creative_culture_1796657487516.jpg',
    alt: 'Editorial preview concept: independent Manila art studio and vinyl listening room with wooden jalousie windows and warm afternoon sunlight.',
    caption: 'Preview concept visual — Independent listening room and design archive.',
    aspectRatio: '4:3',
    isPreviewConcept: true,
  },
  cityExperience: {
    src: '/src/assets/images/story_city_experience_1796657487263.jpg',
    alt: 'Editorial preview concept: twilight view through historic Intramuros stone archways toward the illuminated Manila skyline.',
    caption: 'Preview concept visual — Twilight transition between Intramuros and the bay skyline.',
    aspectRatio: '3:4',
    isPreviewConcept: true,
  },
  visualStoryManila: {
    src: '/src/assets/images/visual_story_manila_1796657487572.jpg',
    alt: 'Editorial preview concept: panoramic view of tropical foliage framing modernist concrete balconies and sunlit Manila avenues.',
    caption: 'Preview concept visual — Tropical modernism and urban avenues in late afternoon light.',
    aspectRatio: '16:9',
    isPreviewConcept: true,
  },
} satisfies Record<string, EditorialImageAsset>;
