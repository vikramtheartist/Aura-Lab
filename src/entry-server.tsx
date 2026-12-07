import React, { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingCallCTA } from './components/FloatingCallCTA';
import {
  buildJsonLdGraph,
  canonicalUrlFor,
  DEFAULT_OG_IMAGE,
  getRouteSeoMeta,
  INDEXABLE_CANONICAL_PATHS,
  SITE_NAME,
} from './seo/routeMeta';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function getPrerenderPaths(): string[] {
  return INDEXABLE_CANONICAL_PATHS;
}

export function renderRoute(urlPath: string, opts?: { is404?: boolean }): {
  headTags: string;
  appHtml: string;
} {
  const meta = opts?.is404
    ? {
      title: 'Page Not Found — AuraLab.Design',
      description:
        'AuraLab.Design is a founder-led Product Design & AI Innovation Studio.',
      canonicalPath: '/',
      robots: 'noindex, follow',
      ogType: 'website' as const,
    }
    : getRouteSeoMeta(urlPath);

  const canonical = canonicalUrlFor(meta.canonicalPath);
  const robots =
    meta.robots ??
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const jsonLd = JSON.stringify(buildJsonLdGraph(meta)).replace(/</g, '\\u003c');

  const headTags = [
    `<title>${escapeHtmlText(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonical)}" />`,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType ?? 'website')}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonical)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(DEFAULT_OG_IMAGE)}" />`,
    `<meta property="og:image:width" content="1670" />`,
    `<meta property="og:image:height" content="941" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(DEFAULT_OG_IMAGE)}" />`,
    `<script type="application/ld+json" data-seo-ld="true">${jsonLd}</script>`,
  ].join('\n    ');

  const appHtml = renderToString(
    <React.StrictMode>
      <StaticRouter location={urlPath}>
        <Header />
        <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
          <AppRoutes />
        </Suspense>
        <FloatingCallCTA />
        <Footer />
      </StaticRouter>
    </React.StrictMode>
  );

  return { headTags, appHtml };
}
