import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function Header() {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isHomePage = pathname === '/';
  const isTransparent = isHomePage && !isScrolled && !mobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 64);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isRouteActive = (target: string) => {
    if (target === '/') return pathname === '/';
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#141414]/60 via-[#141414]/25 to-transparent text-[#F5F2EB]'
            : 'border-b border-[#141414]/12 bg-[#F5F2EB]/95 text-[#141414] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-8 md:h-[72px] lg:px-14">
          {/* Zone 1: Single-line typographic publication wordmark */}
          <Link
            to="/"
            className="font-serif text-[11px] font-medium uppercase tracking-[0.14em] whitespace-nowrap shrink-0 sm:text-sm sm:tracking-[0.2em] md:text-[15px]"
          >
            {SITE_CONFIG.wordmark}
          </Link>

          {/* Zone 2: Minimal navigation links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {SITE_CONFIG.navigation.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active ? 'true' : 'false'}
                  aria-current={active ? 'page' : undefined}
                  className="mtt-underline-link py-1 text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Editorial desk link on desktop, minimal menu button on mobile */}
          <div className="flex items-center shrink-0">
            <Link
              to="/trends"
              className="hidden md:inline-flex mtt-underline-link py-1 text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap shrink-0"
            >
              Read Issue
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-2 text-xs font-medium uppercase tracking-[0.18em] md:hidden"
            >
              <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen animated mobile navigation overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.3, ease: SITE_CONFIG.motion.ease }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#141414] px-6 pt-24 pb-10 text-[#F5F2EB] md:hidden"
          >
            <nav aria-label="Mobile primary navigation" className="flex flex-col gap-5">
              {SITE_CONFIG.navigation.map((item, idx) => {
                const active = isRouteActive(item.to);
                return (
                  <motion.div
                    key={item.to}
                    initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: SITE_CONFIG.motion.ease,
                    }}
                    className="border-b border-[#F5F2EB]/12 pb-4"
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-baseline justify-between font-serif text-4xl tracking-tight transition-colors ${
                        active ? 'text-[#ECE8DF]' : 'text-[#F5F2EB]/85 hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#A5A29B]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-[#F5F2EB]/15 pt-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A5A29B]">
                {SITE_CONFIG.tagline}
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="block text-sm text-[#F5F2EB] underline underline-offset-4"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
