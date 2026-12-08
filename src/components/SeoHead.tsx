import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildCanonicalUrl } from '../utils/editorial';

interface SeoHeadProps {
  title: string;
  description: string;
  pathname: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  structuredData?: Record<string, unknown>;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  pathname,
  ogType = 'website',
  ogImage,
  structuredData,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const robotsValue = SITE_CONFIG.seo.allowIndexing ? 'index, follow' : 'noindex, nofollow';
    const canonicalHref =
      SITE_CONFIG.seo.canonicalBaseUrl
        ? buildCanonicalUrl(pathname, SITE_CONFIG.seo.canonicalBaseUrl)
        : `${window.location.origin}${pathname}`;

    const resolvedImage = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : `${window.location.origin}${ogImage}`
      : `${window.location.origin}/src/assets/images/hero_manila_editorial_1796657485864.jpg`;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robotsValue);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.name);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalHref);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    if (SITE_CONFIG.seo.googleSiteVerification) {
      upsertMeta('name', 'google-site-verification', SITE_CONFIG.seo.googleSiteVerification);
    }

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalHref);

    const scriptId = 'mtt-structured-data';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (structuredData) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(structuredData);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, pathname, ogType, ogImage, structuredData]);

  return null;
}
