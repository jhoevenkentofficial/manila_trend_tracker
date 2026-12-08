import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SITE_CONFIG, EDITORIAL_IMAGES } from '../data/siteConfig';
import { getCategoryCounts, getFeaturedArticle, getLatestArticles } from '../utils/editorial';
import { EditorialMarquee } from '../components/EditorialMarquee';
import {
  EditorialFade,
  EditorialImageFrame,
  MaskedLine,
  ParallaxMedia,
} from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export function HomePage() {
  const featuredArticle = getFeaturedArticle();
  const latestArticles = getLatestArticles();
  const categoryCounts = getCategoryCounts();
  const [activeCategorySlug, setActiveCategorySlug] = useState(CATEGORIES[0].slug);

  const activeCategory =
    CATEGORIES.find((cat) => cat.slug === activeCategorySlug) ?? CATEGORIES[0];

  const [firstLatest, secondLatest, thirdLatest] = latestArticles;

  const homeStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.seo.defaultDescription,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      email: SITE_CONFIG.contactEmail,
    },
  };

  return (
    <>
      <SeoHead
        title={SITE_CONFIG.seo.defaultTitle}
        description={SITE_CONFIG.seo.defaultDescription}
        pathname="/"
        structuredData={homeStructuredData}
      />

      {/* SECTION 01 — CINEMATIC HERO */}
      <section
        aria-label="Manila Trend Trackers hero"
        className="relative flex min-h-[92vh] w-full flex-col justify-end overflow-hidden bg-[#141414] text-[#F5F2EB] md:min-h-screen"
      >
        <ParallaxMedia
          asset={EDITORIAL_IMAGES.heroPlaza}
          priority
          isBackground
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-[#141414]/35 to-[#141414]/50"
          />
        </ParallaxMedia>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-28 pb-10 sm:px-8 sm:pb-14 lg:px-14 lg:pb-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F2EB]/25 pb-4">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#ECE8DF]">
              {SITE_CONFIG.publicationType}
            </span>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#ECE8DF]/80">
              {SITE_CONFIG.editionLabel}
            </span>
          </div>

          <h1 className="font-serif text-[clamp(3.15rem,9vw,9.15rem)] font-normal uppercase leading-[0.94] tracking-[-0.03em] text-[#F5F2EB]">
            <MaskedLine immediate delay={0.05}>
              MANILA
            </MaskedLine>
            <MaskedLine immediate delay={0.14}>
              TREND
            </MaskedLine>
            <MaskedLine immediate delay={0.23}>
              TRACKERS
            </MaskedLine>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[#F5F2EB]/25 pt-6 sm:flex-row sm:items-end md:mt-10">
            <EditorialFade immediate delay={0.28}>
              <p className="font-serif text-xl text-[#F5F2EB] sm:text-2xl md:text-3xl">
                {SITE_CONFIG.tagline}
              </p>
            </EditorialFade>

            <div className="flex items-center gap-8">
              <Link
                to="/trends"
                className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#F5F2EB]"
              >
                <span>Explore Stories</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <a
                href="#editorial-intro"
                aria-label="Scroll to editorial introduction"
                className="hidden min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#ECE8DF]/80 transition-colors hover:text-[#FFFFFF] sm:inline-flex"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — EDITORIAL INTRODUCTION */}
      <section
        id="editorial-intro"
        className="bg-[#F5F2EB] py-20 text-[#141414] sm:py-28 md:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-12">
            <div className="md:col-span-7">
              <p className="mb-5 text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
                Editorial Statement
              </p>
              <h2 className="font-serif text-[clamp(2.6rem,5.8vw,5.5rem)] font-normal leading-[0.96] tracking-[-0.025em] text-[#141414]">
                <MaskedLine>The City.</MaskedLine>
                <MaskedLine delay={0.08}>The Culture.</MaskedLine>
                <MaskedLine delay={0.16}>The Conversation.</MaskedLine>
              </h2>
            </div>

            <EditorialFade delay={0.12} className="md:col-span-4 md:col-start-9">
              <p className="text-base leading-relaxed text-[#141414]/85 md:text-[17px]">
                {SITE_CONFIG.shortDescription}
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
                >
                  <span>About Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </EditorialFade>
          </div>
        </div>
      </section>

      {/* SECTION 03 — FEATURED STORY */}
      <section
        aria-label="Featured story"
        className="border-y border-[#141414]/10 bg-[#ECE8DF] py-20 text-[#141414] sm:py-28 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#141414]/15 pb-4 md:mb-12">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#792B38]">
              The Feature
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#141414]/65">
              {featuredArticle.categoryLabel} · {featuredArticle.editionNote}
            </span>
          </div>

          <Link
            to={`/trends/${featuredArticle.slug}`}
            className="group grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="lg:col-span-7">
              <EditorialImageFrame
                asset={featuredArticle.coverImage}
                aspectClass="aspect-[4/3]"
              />
            </div>

            <EditorialFade className="lg:col-span-5 lg:pl-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#792B38]">
                {featuredArticle.categoryLabel} · {featuredArticle.readingTime}
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#141414]">
                {featuredArticle.title}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#141414]/80">
                {featuredArticle.excerpt}
              </p>
              <span className="mtt-underline-link mt-8 min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]">
                <span>Read Story</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </EditorialFade>
          </Link>
        </div>
      </section>

      {/* SECTION 04 — OVERSIZED TYPOGRAPHY MARQUEE */}
      <EditorialMarquee />

      {/* SECTION 05 — LATEST STORIES */}
      <section
        aria-label="The Latest stories"
        className="bg-[#F5F2EB] py-20 text-[#141414] sm:py-28 md:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#141414]/15 pb-6 sm:flex-row sm:items-end md:mb-16">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
                Provisional Dispatch
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-none tracking-[-0.025em] text-[#141414]">
                <MaskedLine>The Latest</MaskedLine>
              </h2>
            </div>
            <Link
              to="/trends"
              className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
            >
              <span>View All Trends</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Asymmetrical magazine-style grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Story 01 — Tall portrait column */}
            {firstLatest && (
              <article className="lg:col-span-5">
                <Link to={`/trends/${firstLatest.slug}`} className="group block">
                  <EditorialImageFrame
                    asset={firstLatest.coverImage}
                    aspectClass="aspect-[3/4]"
                  />
                  <div className="mt-5 border-t border-[#141414]/15 pt-4">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#792B38]">
                      {firstLatest.categoryLabel} · {firstLatest.publishedLabel}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-snug text-[#141414] sm:text-3xl">
                      {firstLatest.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#141414]/75">
                      {firstLatest.excerpt}
                    </p>
                    <span className="mtt-underline-link mt-5 min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]">
                      <span>Read Story</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            )}

            {/* Right column holding Story 02 (landscape) and Story 03 (staggered) */}
            <div className="flex flex-col gap-14 lg:col-span-6 lg:col-start-7 lg:mt-16">
              {secondLatest && (
                <article>
                  <Link to={`/trends/${secondLatest.slug}`} className="group block">
                    <EditorialImageFrame
                      asset={secondLatest.coverImage}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="mt-5 border-t border-[#141414]/15 pt-4">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#792B38]">
                        {secondLatest.categoryLabel} · {secondLatest.publishedLabel}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl leading-snug text-[#141414] sm:text-3xl">
                        {secondLatest.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#141414]/75">
                        {secondLatest.excerpt}
                      </p>
                      <span className="mtt-underline-link mt-5 min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]">
                        <span>Read Story</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              )}

              {thirdLatest && (
                <article className="lg:ml-auto lg:w-[82%]">
                  <Link to={`/trends/${thirdLatest.slug}`} className="group block">
                    <EditorialImageFrame
                      asset={thirdLatest.coverImage}
                      aspectClass="aspect-[3/4]"
                    />
                    <div className="mt-5 border-t border-[#141414]/15 pt-4">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#792B38]">
                        {thirdLatest.categoryLabel} · {thirdLatest.publishedLabel}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl leading-snug text-[#141414] sm:text-3xl">
                        {thirdLatest.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#141414]/75">
                        {thirdLatest.excerpt}
                      </p>
                      <span className="mtt-underline-link mt-5 min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]">
                        <span>Read Story</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — EXPLORE THE CULTURE */}
      <section
        aria-label="Explore the Culture categories"
        className="border-t border-[#141414]/10 bg-[#ECE8DF] py-20 text-[#141414] sm:py-28 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
                Editorial Index
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.25rem,4.5vw,4rem)] font-normal leading-none tracking-[-0.025em]">
                <MaskedLine>Explore the Culture</MaskedLine>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#141414]/75">
              Browse Manila Trend Trackers by editorial lens. Select any discipline to filter the Trends archive.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Category index list */}
            <div className="divide-y divide-[#141414]/15 border-y border-[#141414]/15 lg:col-span-7">
              {CATEGORIES.map((category, idx) => {
                const count = categoryCounts[category.slug] ?? 0;
                const isSelected = activeCategory.slug === category.slug;
                return (
                  <Link
                    key={category.slug}
                    to={`/trends?category=${category.slug}`}
                    onMouseEnter={() => setActiveCategorySlug(category.slug)}
                    onFocus={() => setActiveCategorySlug(category.slug)}
                    className="group flex min-h-[64px] items-center justify-between gap-4 py-5 transition-colors duration-200 hover:text-[#792B38]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span className="font-sans text-xs tabular-nums text-[#141414]/50">
                        0{idx + 1}
                      </span>
                      <div>
                        <span
                          className={`font-serif text-2xl transition-transform duration-300 sm:text-4xl ${
                            isSelected ? 'italic text-[#792B38]' : 'text-[#141414]'
                          }`}
                        >
                          {category.name}
                        </span>
                        <p className="mt-1 hidden text-xs text-[#141414]/65 sm:block">
                          {category.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#141414]/60 tabular-nums">
                        {count > 0 ? `${count} ${count === 1 ? 'Story' : 'Stories'}` : 'Upcoming'}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Active editorial preview frame */}
            <div className="lg:col-span-5">
              <Link
                to={`/trends?category=${activeCategory.slug}`}
                className="group block"
              >
                <EditorialImageFrame
                  asset={activeCategory.coverImage}
                  aspectClass="aspect-[4/5]"
                  imgClassName="object-[50%_20%]"
                />
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#141414]/15 pt-3">
                  <span className="font-serif text-xl text-[#141414]">
                    {activeCategory.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#792B38]">
                    Open Category
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — VISUAL STORYTELLING */}
      <section
        aria-label="Visual storytelling feature"
        className="relative flex min-h-[72vh] w-full items-end overflow-hidden bg-[#141414] text-[#F5F2EB] md:min-h-[85vh]"
      >
        <ParallaxMedia
          asset={EDITORIAL_IMAGES.visualStoryManila}
          isBackground
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-[#141414]/35 to-[#141414]/20"
          />
        </ParallaxMedia>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#ECE8DF]">
              Visual Storytelling · Metro Manila
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-normal leading-[0.96] tracking-[-0.025em] text-[#F5F2EB]">
              <MaskedLine>A City That Never</MaskedLine>
              <MaskedLine delay={0.1}>Stops Creating.</MaskedLine>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#F5F2EB]/85 sm:text-base">
              Between heritage stonework, tropical concrete modernism, and independent night studios, Manila’s creative pulse moves in layered rhythms worth documenting with patience.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 08 — ABOUT MANILA TREND TRACKERS */}
      <section
        aria-label="About Manila Trend Trackers"
        className="bg-[#F5F2EB] py-20 text-[#141414] sm:py-28 md:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
            <div className="lg:col-span-6">
              <EditorialImageFrame
                asset={EDITORIAL_IMAGES.creativeCulture}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="h-full"
              />
            </div>

            <EditorialFade className="flex flex-col justify-between py-2 lg:col-span-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
                  About the Publication
                </p>
                <h2 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#141414]">
                  Always Curious.
                  <br />
                  Always Discovering.
                </h2>
              </div>

              <div className="mt-10 border-t border-[#141414]/15 pt-8 lg:mt-16">
                <p className="max-w-lg text-base leading-relaxed text-[#141414]/80">
                  Manila Trend Trackers is an independent digital editorial and lifestyle publication dedicated to documenting the evolving aesthetic, creative, and cultural character of Manila through photography-led storytelling.
                </p>
                <div className="mt-7">
                  <Link
                    to="/about"
                    className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
                  >
                    <span>About Us</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </EditorialFade>
          </div>
        </div>
      </section>

      {/* SECTION 09 — CONTACT AND COLLABORATIONS */}
      <section
        aria-label="Contact and collaborations"
        className="border-t border-[#141414]/10 bg-[#ECE8DF] py-20 text-[#141414] sm:py-28 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
                Contact &amp; Collaborations
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.5rem,5.2vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#141414]">
                <MaskedLine>Let&apos;s Start a</MaskedLine>
                <MaskedLine delay={0.08}>Conversation.</MaskedLine>
              </h2>
            </div>

            <EditorialFade className="md:col-span-5">
              <p className="text-base leading-relaxed text-[#141414]/80">
                For editorial inquiries, creative collaborations, and partnership opportunities, get in touch with Manila Trend Trackers.
              </p>
              <div className="mt-7 flex flex-col items-start gap-4">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="mtt-underline-link min-h-[44px] items-center break-all font-serif text-xl text-[#792B38] sm:text-2xl"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                <Link
                  to="/contact"
                  className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
                >
                  <span>Visit Contact Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </EditorialFade>
          </div>
        </div>
      </section>
    </>
  );
}
