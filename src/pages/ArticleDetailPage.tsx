import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Link2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { getArticleBySlug, getRelatedArticles } from '../utils/editorial';
import { EditorialFade, EditorialImageFrame, MaskedLine } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug);
  const [copied, setCopied] = useState(false);

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedStories = getRelatedArticles(article.slug, 2);

  const handleCopyLink = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback selection if clipboard permission is restricted
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seo.description,
    articleSection: article.categoryLabel,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
    },
  };

  return (
    <>
      <SeoHead
        title={article.seo.title}
        description={article.seo.description}
        pathname={`/trends/${article.slug}`}
        ogType="article"
        ogImage={article.coverImage.src}
        structuredData={articleStructuredData}
      />

      <article className="bg-[#F5F2EB] pt-28 pb-20 text-[#141414] sm:pt-36 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {/* Top navigation & share bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#141414]/15 pb-5">
            <Link
              to="/trends"
              className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Trends</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#141414]/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#141414] transition-colors duration-200 hover:bg-[#141414] hover:text-[#F5F2EB]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          {/* Article header */}
          <header className="mx-auto max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.22em] text-[#792B38]">
              <span>{article.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime}</span>
            </div>

            <h1 className="mt-5 font-serif text-[clamp(2.5rem,6vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#141414]">
              <MaskedLine immediate>{article.title}</MaskedLine>
            </h1>

            <p className="mt-6 max-w-2xl font-serif text-xl leading-snug text-[#141414]/80 sm:text-2xl">
              {article.subtitle}
            </p>

            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#A5A29B]">
              {article.editionNote} · {SITE_CONFIG.name}
            </p>
          </header>

          {/* Immersive cover photography */}
          <figure className="mx-auto mt-12 max-w-5xl">
            <EditorialImageFrame
              asset={article.coverImage}
              aspectClass={article.layoutHint === 'portrait' ? 'aspect-[4/5] max-w-2xl mx-auto' : 'aspect-[16/10]'}
              priority
              hoverZoom={false}
              immediate
            />
            <figcaption className="mx-auto mt-3 max-w-2xl text-xs italic text-[#141414]/65">
              {article.coverImage.caption}
            </figcaption>
          </figure>

          {/* Comfortable reading column */}
          <div className="mx-auto mt-14 max-w-2xl space-y-7">
            {article.body.map((block, index) => {
              if (block.type === 'subheading' && block.text) {
                return (
                  <h2
                    key={index}
                    className="pt-4 font-serif text-2xl leading-snug text-[#141414] sm:text-3xl"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === 'pullquote' && block.text) {
                return (
                  <blockquote
                    key={index}
                    className="my-10 border-y border-[#141414]/15 py-8 font-serif text-2xl italic leading-snug text-[#792B38] sm:text-3xl"
                  >
                    {block.text}
                  </blockquote>
                );
              }

              if (block.type === 'image' && block.image) {
                return (
                  <figure key={index} className="my-10">
                    <EditorialImageFrame
                      asset={block.image}
                      aspectClass="aspect-[16/10]"
                      hoverZoom={false}
                    />
                    <figcaption className="mt-2.5 text-xs italic text-[#141414]/65">
                      {block.image.caption}
                    </figcaption>
                  </figure>
                );
              }

              if (block.text) {
                const isFirstParagraph = index === 0;
                return (
                  <p
                    key={index}
                    className={`text-base leading-[1.82] text-[#141414]/85 sm:text-[17px] ${
                      isFirstParagraph
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:text-[#792B38]'
                        : ''
                    }`}
                  >
                    {block.text}
                  </p>
                );
              }

              return null;
            })}
          </div>
        </div>
      </article>

      {/* Related Stories */}
      <section
        aria-label="Related stories"
        className="border-t border-[#141414]/12 bg-[#ECE8DF] py-16 text-[#141414] sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-10 flex items-end justify-between border-b border-[#141414]/15 pb-4">
            <h2 className="font-serif text-3xl text-[#141414] sm:text-4xl">
              Related Stories
            </h2>
            <Link
              to="/trends"
              className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
            >
              <span>All Stories</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <EditorialFade className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {relatedStories.map((related) => (
              <Link
                key={related.id}
                to={`/trends/${related.slug}`}
                className="group block"
              >
                <EditorialImageFrame asset={related.coverImage} aspectClass="aspect-[4/3]" />
                <div className="mt-4 border-t border-[#141414]/15 pt-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#792B38]">
                    {related.categoryLabel} · {related.readingTime}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#141414] sm:text-3xl">
                    {related.title}
                  </h3>
                </div>
              </Link>
            ))}
          </EditorialFade>
        </div>
      </section>
    </>
  );
}
