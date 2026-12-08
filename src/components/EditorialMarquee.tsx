import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function EditorialMarquee() {
  const [isPausedByButton, setIsPausedByButton] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isPaused = isPausedByButton || isHovered;

  return (
    <section
      aria-label="Editorial signature strip"
      className="relative overflow-hidden border-y border-[#141414]/15 bg-[#792B38] py-8 text-[#F5F2EB] sm:py-10 md:py-14"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mtt-marquee-track items-center" data-paused={isPaused ? 'true' : 'false'}>
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            aria-hidden={index > 0}
            className="flex shrink-0 items-center"
          >
            <span className="font-serif text-4xl font-normal tracking-[-0.02em] whitespace-nowrap px-6 sm:text-5xl md:text-7xl md:px-10">
              {SITE_CONFIG.marqueeText}
            </span>
            <span className="text-lg opacity-60 sm:text-2xl" aria-hidden="true">
              —
            </span>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-4 flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB]/75">
          {SITE_CONFIG.tagline}
        </span>
        <button
          type="button"
          onClick={() => setIsPausedByButton((prev) => !prev)}
          aria-pressed={isPausedByButton}
          aria-label={isPausedByButton ? 'Resume marquee text animation' : 'Pause marquee text animation'}
          className="inline-flex min-h-[40px] items-center gap-2 border border-[#F5F2EB]/30 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#F5F2EB] transition-colors duration-200 hover:bg-[#F5F2EB] hover:text-[#792B38]"
        >
          {isPausedByButton ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
