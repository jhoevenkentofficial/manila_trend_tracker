import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCanonicalUrl,
  filterArticlesByCategory,
  getArticleBySlug,
  getCategoryCounts,
  getFeaturedArticle,
  getLatestArticles,
  getRelatedArticles,
  isValidCategorySlug,
} from './editorial';

test('getFeaturedArticle returns the featured story', () => {
  const featured = getFeaturedArticle();
  assert.equal(featured.slug, 'manila-through-a-different-lens');
  assert.equal(featured.isFeatured, true);
});

test('getLatestArticles returns the three provisional latest stories', () => {
  const latest = getLatestArticles();
  assert.equal(latest.length, 3);
  assert.deepEqual(
    latest.map((a) => a.title),
    [
      'The New Face of Manila Street Style',
      "Inside Manila's Creative Culture",
      'A Different Way to Experience the City',
    ]
  );
});

test('filterArticlesByCategory filters accurately and handles empty categories', () => {
  assert.equal(filterArticlesByCategory('all').length, 4);
  assert.equal(filterArticlesByCategory(null).length, 4);
  assert.equal(filterArticlesByCategory('fashion').length, 1);
  assert.equal(filterArticlesByCategory('events').length, 0);
});

test('getArticleBySlug resolves known articles and returns undefined for unknown slugs', () => {
  const found = getArticleBySlug('the-new-face-of-manila-street-style');
  assert.ok(found);
  assert.equal(found?.category, 'fashion');
  assert.equal(getArticleBySlug('does-not-exist'), undefined);
});

test('getRelatedArticles excludes the active article and respects limit', () => {
  const related = getRelatedArticles('the-new-face-of-manila-street-style', 2);
  assert.equal(related.length, 2);
  assert.ok(related.every((item) => item.slug !== 'the-new-face-of-manila-street-style'));
});

test('getCategoryCounts calculates counts for every configured category', () => {
  const counts = getCategoryCounts();
  assert.equal(counts.fashion, 1);
  assert.equal(counts.culture, 1);
  assert.equal(counts.lifestyle, 1);
  assert.equal(counts['creative-people'], 1);
  assert.equal(counts['food-and-places'], 0);
  assert.equal(counts.events, 0);
});

test('isValidCategorySlug validates known slugs only', () => {
  assert.equal(isValidCategorySlug('fashion'), true);
  assert.equal(isValidCategorySlug('creative-people'), true);
  assert.equal(isValidCategorySlug('unknown'), false);
  assert.equal(isValidCategorySlug(null), false);
});

test('buildCanonicalUrl formats relative and absolute canonical paths cleanly', () => {
  assert.equal(buildCanonicalUrl('/trends', ''), '/trends');
  assert.equal(buildCanonicalUrl('about', ''), '/about');
  assert.equal(buildCanonicalUrl('/trends', 'https://example.com/'), 'https://example.com/trends');
});
