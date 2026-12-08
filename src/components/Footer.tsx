import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#141414] text-[#F5F2EB]">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 md:pt-24 md:pb-12 lg:px-14">
        {/* Top grid: Positioning statement, navigation, and inquiries */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#F5F2EB]/15 pb-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#A5A29B]">
              {SITE_CONFIG.publicationType}
            </p>
            <p className="mt-4 max-w-md font-serif text-2xl leading-snug text-[#F5F2EB] sm:text-3xl">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A5A29B]">
              {SITE_CONFIG.shortDescription}
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#A5A29B]">
              Publication
            </h2>
            <ul className="mt-5 space-y-3">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="mtt-underline-link text-sm text-[#F5F2EB] transition-opacity hover:opacity-80"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#A5A29B]">
              Editorial Inquiries
            </h2>
            <div className="mt-5 space-y-4">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="mtt-underline-link break-all text-sm text-[#F5F2EB]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              <p className="text-xs leading-relaxed text-[#A5A29B]">
                Manila, Philippines · {SITE_CONFIG.editionLabel}
              </p>

              {SITE_CONFIG.socialLinks.length > 0 && (
                <ul className="flex flex-wrap gap-4 pt-2">
                  {SITE_CONFIG.socialLinks.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mtt-underline-link text-xs uppercase tracking-[0.18em] text-[#F5F2EB]"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Oversized publication wordmark */}
        <div className="border-b border-[#F5F2EB]/15 py-10 md:py-14">
          <Link
            to="/"
            aria-label="Manila Trend Trackers home"
            className="block font-serif text-[clamp(2.15rem,6.9vw,6.8rem)] leading-[0.94] tracking-[-0.025em] text-[#F5F2EB] transition-opacity duration-300 hover:opacity-90"
          >
            {SITE_CONFIG.wordmark}
          </Link>
        </div>

        {/* Bottom legal / copyright row */}
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-[#A5A29B] sm:flex-row sm:items-center">
          <p>© {currentYear} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>{SITE_CONFIG.editorialStatement}</p>
        </div>
      </div>
    </footer>
  );
}
