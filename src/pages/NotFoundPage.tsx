import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MaskedLine } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title={`Page Not Found | ${SITE_CONFIG.name}`}
        description="The requested page could not be found on Manila Trend Trackers."
        pathname="/404"
      />

      <section className="flex min-h-[75vh] items-center bg-[#F5F2EB] pt-28 pb-20 text-[#141414]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
            404 · Unlisted Page
          </p>
          <h1 className="mt-4 font-serif text-[clamp(3.2rem,8vw,6.75rem)] font-normal leading-[0.92] tracking-[-0.03em]">
            <MaskedLine immediate>Page Not Found.</MaskedLine>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#141414]/80">
            The edition or page you are looking for has moved or does not exist. Return to the publication front page or browse current stories.
          </p>
          <div className="mt-10 flex flex-wrap gap-8">
            <Link
              to="/"
              className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/trends"
              className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#792B38]"
            >
              <span>Browse Trends</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
