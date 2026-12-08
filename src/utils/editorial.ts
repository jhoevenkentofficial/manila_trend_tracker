import { CATEGORIES, type CategorySlug, type EditorialCategory } from '../data/categories';
import { ARTICLES, type EditorialArticle } from '../data/articles';
import { SITE_CONFIG } from '../data/siteConfig';

export function getFeaturedArticle(articles: EditorialArticle[] = ARTICLES): EditorialArticle {
  return articles.find((article) => article.isFeatured) ?? articles[0];
}

export function getLatestArticles(articles: EditorialArticle[] = ARTICLES): EditorialArticle[] {
  return articles.filter((article) => article.isLatest);
}

export function getArticleBySlug(
  slug: string | undefined,
  articles: EditorialArticle[] = ARTICLES
): EditorialArticle | undefined {
  if (!slug) return undefined;
  return articles.find((article) => article.slug === slug);
}

export function filterArticlesByCategory(
  categorySlug: string | null | undefined,
  articles: EditorialArticle[] = ARTICLES
): EditorialArticle[] {
  if (!categorySlug || categorySlug === 'all') {
    return articles;
  }
  return articles.filter((article) => article.category === categorySlug);
}

export function getRelatedArticles(
  currentSlug: string,
  limit = 2,
  articles: EditorialArticle[] = ARTICLES
): EditorialArticle[] {
  const current = getArticleBySlug(currentSlug, articles);
  const others = articles.filter((article) => article.slug !== currentSlug);

  if (!current) {
    return others.slice(0, limit);
  }

  const prioritized = [...others].sort((a, b) => {
    const aSameCat = a.category === current.category ? 1 : 0;
    const bSameCat = b.category === current.category ? 1 : 0;
    return bSameCat - aSameCat;
  });

  return prioritized.slice(0, limit);
}

export function getCategoryCounts(
  categories: EditorialCategory[] = CATEGORIES,
  articles: EditorialArticle[] = ARTICLES
): Record<CategorySlug, number> {
  const counts = {} as Record<CategorySlug, number>;
  for (const cat of categories) {
    counts[cat.slug] = 0;
  }
  for (const article of articles) {
    counts[article.category] = (counts[article.category] ?? 0) + 1;
  }
  return counts;
}

export function isValidCategorySlug(
  slug: string | null | undefined,
  categories: EditorialCategory[] = CATEGORIES
): slug is CategorySlug {
  if (!slug) return false;
  return categories.some((category) => category.slug === slug);
}

export function buildCanonicalUrl(pathname: string, baseUrl: string = SITE_CONFIG.seo.canonicalBaseUrl): string {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (!baseUrl) {
    return normalizedPath;
  }
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return `${cleanBase}${normalizedPath}`;
}
