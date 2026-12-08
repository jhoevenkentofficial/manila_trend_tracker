import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  filterArticlesByCategory,
  getCategoryCounts,
  getFeaturedArticle,
  isValidCategorySlug,
} from '../utils/editorial';
import { EditorialFade, EditorialImageFrame, MaskedLine } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export function TrendsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category');
  const activeCategory = isValidCategorySlug(rawCategory) ? rawCategory : 'all';

  const featuredArticle = getFeaturedArticle();
  const categoryCounts = getCategoryCounts();
  const filteredArticles = filterArticlesByCategory(activeCategory);

  const activeCategoryObj = CATEGORIES.find((cat) => cat.slug === activeCategory);

  const handleSelectCategory = (slug: string) => {
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const trendsStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: activeCategoryObj
      ? `${activeCategoryObj.name} | Trends — Manila Trend Trackers`
      : 'Trends & Stories | Manila Trend Trackers',
    description:
      'Browse curated fashion, culture, lifestyle, and city perspectives from Manila Trend Trackers.',
  };

  return (
    <>
      <SeoHead
        title={
          activeCategoryObj
            ? `${activeCategoryObj.name} | Manila Trend Trackers`
            : 'Trends & Stories | Manila Trend Trackers'
        }
        description="Explore provisional editorial stories across Manila fashion, culture, lifestyle, and creative spaces."
        pathname={activeCategory === 'all' ? '/trends' : `/trends?category=${activeCategory}`}
        structuredData={trendsStructuredData}
      />

      <section className="bg-[#F5F2EB] pt-28 pb-16 text-[#141414] sm:pt-36 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
            {SITE_CONFIG.editionLabel}
          </p>
          <h1 className="mt-4 font-serif text-[clamp(3rem,7.5vw,6.75rem)] font-normal leading-[0.92] tracking-[-0.03em]">
            <MaskedLine immediate>Trends &amp; Stories</MaskedLine>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#141414]/80">
            Curated provisional stories examining Manila’s style, architecture, and independent creative communities.
          </p>

          {/* Interactive category filter bar */}
          <div
            role="region"
            aria-label="Filter stories by category"
            className="mt-10 flex flex-wrap items-center gap-2 border-y border-[#141414]/15 py-4"
          >
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              aria-pressed={activeCategory === 'all'}
              className={`min-h-[40px] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                activeCategory === 'all'
                  ? 'bg-[#141414] text-[#F5F2EB]'
                  : 'text-[#141414]/75 hover:bg-[#ECE8DF] hover:text-[#141414]'
              }`}
            >
              All ({filterArticlesByCategory('all').length})
            </button>

            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.slug;
              const count = categoryCounts[category.slug] ?? 0;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => handleSelectCategory(category.slug)}
                  aria-pressed={isActive}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#792B38] text-[#F5F2EB]'
                      : 'text-[#141414]/75 hover:bg-[#ECE8DF] hover:text-[#141414]'
                  }`}
                >
                  {category.name} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Story highlight when viewing All */}
      {activeCategory === 'all' && (
        <section
          aria-label="Featured story"
          className="border-b border-[#141414]/10 bg-[#ECE8DF] py-14 text-[#141414] sm:py-20"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <Link
              to={`/trends/${featuredArticle.slug}`}
              className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className="lg:col-span-7">
                <EditorialImageFrame
                  asset={featuredArticle.coverImage}
                  aspectClass="aspect-[4/3]"
                  immediate
                />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#792B38]">
                  The Feature · {featuredArticle.categoryLabel}
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
                  {featuredArticle.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#141414]/80 sm:text-base">
                  {featuredArticle.excerpt}
                </p>
                <span className="mtt-underline-link mt-7 min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]">
                  <span>Read Story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Asymmetrical article grid or clear empty category state */}
      <section
        aria-label="Article archive"
        className="bg-[#F5F2EB] py-16 text-[#141414] sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {filteredArticles.length === 0 ? (
            <EditorialFade className="border border-[#141414]/15 bg-[#ECE8DF] px-6 py-16 text-center sm:px-12 sm:py-24">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
                {activeCategoryObj?.name ?? 'Category'} · Upcoming Edition
              </p>
              <h2 className="mx-auto mt-4 max-w-lg font-serif text-3xl leading-tight text-[#141414] sm:text-4xl">
                Stories for {activeCategoryObj?.name ?? 'this category'} are currently in curation.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#141414]/75">
                {activeCategoryObj?.shortDescription} Provisional dispatches for this section will be published once final editorial materials arrive.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => handleSelectCategory('all')}
                  className="inline-flex min-h-[44px] items-center border border-[#141414] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#141414] transition-colors duration-200 hover:bg-[#141414] hover:text-[#F5F2EB]"
                >
                  View All Stories
                </button>
              </div>
            </EditorialFade>
          ) : (
            <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12">
              {filteredArticles.map((article, index) => {
                const isWide = index % 3 === 1;
                const colSpan =
                  filteredArticles.length === 1
                    ? 'md:col-span-7'
                    : isWide
                      ? 'md:col-span-7'
                      : 'md:col-span-5';
                const aspect =
                  article.layoutHint === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]';

                return (
                  <article
                    key={article.id}
                    className={`${colSpan} ${index === 2 ? 'md:mt-10' : ''}`}
                  >
                    <Link to={`/trends/${article.slug}`} className="group block">
                      <EditorialImageFrame asset={article.coverImage} aspectClass={aspect} />
                      <div className="mt-5 border-t border-[#141414]/15 pt-4">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#792B38]">
                          {article.categoryLabel} · {article.publishedLabel} · {article.readingTime}
                        </p>
                        <h2 className="mt-2 font-serif text-2xl leading-snug text-[#141414] sm:text-3xl">
                          {article.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#141414]/75">
                          {article.excerpt}
                        </p>
                        <span className="mtt-underline-link mt-5 min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]">
                          <span>Read Story</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
