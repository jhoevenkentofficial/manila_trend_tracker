import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_IMAGES, SITE_CONFIG } from '../data/siteConfig';
import { EditorialFade, EditorialImageFrame, MaskedLine } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export function AboutPage() {
  const aboutStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.shortDescription,
  };

  return (
    <>
      <SeoHead
        title={`About | ${SITE_CONFIG.name}`}
        description="Learn about Manila Trend Trackers, an independent digital publication exploring Manila fashion, culture, lifestyle, and photography-led storytelling."
        pathname="/about"
        structuredData={aboutStructuredData}
      />

      <section className="bg-[#F5F2EB] pt-28 pb-16 text-[#141414] sm:pt-36 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
            About the Publication
          </p>
          <h1 className="mt-4 max-w-5xl font-serif text-[clamp(2.8rem,7vw,6.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
            <MaskedLine immediate>Always Curious.</MaskedLine>
            <MaskedLine immediate delay={0.1}>
              Always Discovering.
            </MaskedLine>
          </h1>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#141414]/15 pt-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <EditorialImageFrame
                asset={EDITORIAL_IMAGES.featuredGallery}
                aspectClass="aspect-[4/3]"
                immediate
              />
            </div>

            <EditorialFade immediate delay={0.12} className="flex flex-col justify-between lg:col-span-6">
              <div className="space-y-6">
                <h2 className="font-serif text-3xl leading-snug text-[#141414] sm:text-4xl">
                  {SITE_CONFIG.editorialStatement}
                </h2>
                <p className="text-base leading-relaxed text-[#141414]/85">
                  {SITE_CONFIG.shortDescription}
                </p>
                <p className="text-base leading-relaxed text-[#141414]/80">
                  Designed as an independent digital publication, Manila Trend Trackers approaches contemporary city life with editorial patience—pairing thoughtful observation with cinematic photography.
                </p>
              </div>
            </EditorialFade>
          </div>
        </div>
      </section>

      {/* Editorial Vision & Content Focus */}
      <section className="border-t border-[#141414]/10 bg-[#ECE8DF] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <EditorialFade className="border-t border-[#141414]/20 pt-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#792B38]">
                01 · Editorial Vision
              </p>
              <h3 className="mt-4 font-serif text-2xl text-[#141414]">
                Perspective Over Speed
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#141414]/80">
                Rather than chasing fleeting noise, each feature is structured to give ideas, spaces, and visual essays room to breathe.
              </p>
            </EditorialFade>

            <EditorialFade delay={0.08} className="border-t border-[#141414]/20 pt-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#792B38]">
                02 · Content Focus
              </p>
              <h3 className="mt-4 font-serif text-2xl text-[#141414]">
                Fashion, Culture &amp; Places
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#141414]/80">
                Coverage spans emerging style sensibilities, creative spaces, urban rituals, neighborhood tables, and cultural gatherings across Manila.
              </p>
            </EditorialFade>

            <EditorialFade delay={0.16} className="border-t border-[#141414]/20 pt-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#792B38]">
                03 · Visual Language
              </p>
              <h3 className="mt-4 font-serif text-2xl text-[#141414]">
                Photography-Led Storytelling
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#141414]/80">
                Imagery anchors every narrative, treating Manila’s light, architecture, and human presence with magazine-grade composure.
              </p>
            </EditorialFade>
          </div>
        </div>
      </section>

      {/* Contact Invitation */}
      <section className="bg-[#F5F2EB] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-8 border-t border-[#141414]/15 pt-12 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
                Collaborate
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
                Let&apos;s Start a Conversation.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-8">
              <Link
                to="/contact"
                className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/trends"
                className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#792B38]"
              >
                <span>Read Trends</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
