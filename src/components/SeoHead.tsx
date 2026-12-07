import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  buildJsonLdGraph,
  canonicalUrlFor,
  DEFAULT_OG_IMAGE,
  getRouteSeoMeta,
  SITE_NAME,
} from '../seo/routeMeta';

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Keeps document title, meta description, canonical URL, Open Graph,
 * Twitter Card metadata, and JSON-LD structured data synchronized on route changes.
 */
export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteSeoMeta(pathname);
    const canonical = canonicalUrlFor(meta.canonicalPath);
    const robots =
      meta.robots ??
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = meta.title;
    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('name', 'robots', robots);
    upsertLinkTag('canonical', canonical);

    upsertMetaTag('property', 'og:type', meta.ogType ?? 'website');
    upsertMetaTag('property', 'og:site_name', SITE_NAME);
    upsertMetaTag('property', 'og:url', canonical);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);
    upsertMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);

    let ldScript = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"][data-seo-ld="true"]'
    );
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-seo-ld', 'true');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(buildJsonLdGraph(meta));
  }, [pathname]);

  return null;
};
