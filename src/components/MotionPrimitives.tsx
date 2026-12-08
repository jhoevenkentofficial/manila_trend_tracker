import { ReactNode, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG, type EditorialImageAsset } from '../data/siteConfig';

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function MaskedLine({ children, delay = 0, immediate = false, className = '' }: MaskedLineProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={`block pb-[0.05em] ${className}`}>{children}</span>;
  }

  return (
    <motion.span
      className="block overflow-hidden pb-[0.06em]"
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : {
            whileInView: 'visible',
            viewport: { once: true, amount: 0.05 },
          })}
    >
      <motion.span
        className={`block ${className}`}
        variants={{
          hidden: { y: '105%', opacity: 0 },
          visible: { y: '0%', opacity: 1 },
        }}
        transition={{
          duration: SITE_CONFIG.motion.revealDuration,
          delay,
          ease: SITE_CONFIG.motion.ease,
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

interface EditorialFadeProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function EditorialFade({ children, delay = 0, immediate = false, className = '' }: EditorialFadeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ y: 20, opacity: 0 }}
      {...(immediate
        ? { animate: { y: 0, opacity: 1 } }
        : {
            whileInView: { y: 0, opacity: 1 },
            viewport: { once: true, amount: 0.05 },
          })}
      transition={{
        duration: 0.75,
        delay,
        ease: SITE_CONFIG.motion.ease,
      }}
    >
      {children}
    </motion.div>
  );
}

interface EditorialImageFrameProps {
  asset: EditorialImageAsset;
  aspectClass?: string;
  priority?: boolean;
  hoverZoom?: boolean;
  className?: string;
  imgClassName?: string;
  immediate?: boolean;
}

export function EditorialImageFrame({
  asset,
  aspectClass,
  priority = false,
  hoverZoom = true,
  className = '',
  imgClassName = '',
  immediate = false,
}: EditorialImageFrameProps) {
  const [hasError, setHasError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const resolvedAspect =
    aspectClass ??
    (asset.aspectRatio === '16:9'
      ? 'aspect-[16/9]'
      : asset.aspectRatio === '3:4'
        ? 'aspect-[3/4]'
        : 'aspect-[4/3]');

  return (
    <div
      className={`relative overflow-hidden bg-[#ECE8DF] ${resolvedAspect} ${className}`}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={asset.alt}
          className="flex h-full w-full flex-col justify-between border border-[#141414]/10 bg-gradient-to-br from-[#ECE8DF] via-[#F5F2EB] to-[#E2DDD2] p-6 text-[#141414]"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#792B38]">
            Manila Trend Trackers
          </span>
          <p className="font-serif text-lg leading-snug text-[#141414]/80">{asset.caption}</p>
        </div>
      ) : prefersReducedMotion ? (
        <img
          src={asset.src}
          alt={asset.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${hoverZoom ? 'transition-transform duration-700 ease-out group-hover:scale-[1.03]' : ''} ${imgClassName}`}
        />
      ) : (
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1.05, opacity: 0.9 }}
          {...(immediate
            ? { animate: { scale: 1, opacity: 1 } }
            : {
                whileInView: { scale: 1, opacity: 1 },
                viewport: { once: true, amount: 0.05 },
              })}
          transition={{ duration: 0.95, ease: SITE_CONFIG.motion.ease }}
        >
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${hoverZoom ? 'transition-transform duration-700 ease-out group-hover:scale-[1.03]' : ''} ${imgClassName}`}
          />
        </motion.div>
      )}
    </div>
  );
}

interface ParallaxMediaProps {
  asset: EditorialImageAsset;
  priority?: boolean;
  isBackground?: boolean;
  className?: string;
  children?: ReactNode;
}

export function ParallaxMedia({
  asset,
  priority = false,
  isBackground = false,
  className = '',
  children,
}: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div
      ref={containerRef}
      className={`${isBackground ? 'absolute inset-0' : 'relative'} overflow-hidden bg-[#141414] ${className}`}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={asset.alt}
          className="flex h-full w-full items-center justify-center bg-[#141414] p-8 text-[#F5F2EB]/70"
        >
          <span className="font-serif text-xl">{asset.caption}</span>
        </div>
      ) : (
        <motion.div
          style={prefersReducedMotion ? undefined : { y }}
          className="absolute -inset-y-[7%] inset-x-0"
        >
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        </motion.div>
      )}
      {children}
    </div>
  );
}
