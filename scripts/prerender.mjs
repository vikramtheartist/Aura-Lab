import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const manifestPath = path.join(distDir, '.vite', 'manifest.json');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html missing — run client vite build first.');
}

const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
  : {};

const ROUTE_ENTRY_MAP = [
  {
    match: (r) => r === '/',
    entry: 'src/pages/HomePage.tsx',
    lcpPreload: {
      type: 'image/avif',
      imageSrcSet: '/hero-poster-860.avif 860w, /hero-poster.avif 1670w',
      imageSizes: '100vw',
    },
  },
  { match: (r) => r === '/services/', entry: 'src/pages/ServicesPage.tsx' },
  {
    match: (r) =>
      r === '/services/digital-products/' ||
      r === '/services/branding-experiences/' ||
      r === '/services/product-adoption/' ||
      r === '/services/digital-marketing/',
    entry: 'src/pages/ServiceCategoryPage.tsx',
  },
  { match: (r) => r === '/services/product-design/', entry: 'src/pages/ProductDesignServicePage.tsx' },
  { match: (r) => r === '/services/ai-product-design/', entry: 'src/pages/AiProductDesignServicePage.tsx' },
  { match: (r) => r.startsWith('/services/'), entry: 'src/pages/ServiceDetailPage.tsx' },
  { match: (r) => r === '/pricing/', entry: 'src/pages/PricingPage.tsx' },
  {
    match: (r) => r === '/works/',
    entry: 'src/pages/WorksPage.tsx',
    lcpPreload: {
      type: 'image/avif',
      imageSrcSet: '/aura-cards-poster-480.avif 480w, /aura-cards-poster.avif 640w',
      imageSizes: '(max-width: 767px) 100vw, 78vw',
    },
  },
  { match: (r) => r.startsWith('/works/'), entry: 'src/pages/CaseStudyPage.tsx' },
  { match: (r) => r === '/about/', entry: 'src/pages/AboutPage.tsx' },
  { match: (r) => r === '/ai-adoption/', entry: 'src/pages/AiAdoptionPage.tsx' },
  { match: (r) => r === '/locations/dubai/', entry: 'src/pages/DubaiLocationPage.tsx' },
  { match: (r) => r === '/contact/', entry: 'src/pages/ContactPage.tsx' },
];

function collectChunkAssets(entryKey) {
  const css = new Set();
  const js = new Set();
  const visited = new Set();

  const walk = (key) => {
    if (!key || visited.has(key)) return;
    visited.add(key);
    const chunk = manifest[key];
    if (!chunk) return;
    if (chunk.file) js.add(`/${chunk.file}`);
    if (Array.isArray(chunk.css)) {
      chunk.css.forEach((href) => css.add(`/${href}`));
    }
    if (Array.isArray(chunk.imports)) {
      chunk.imports.forEach(walk);
    }
  };

  walk(entryKey);
  return { css: [...css], js: [...js] };
}

function buildRouteHeadExtras(routePath) {
  const matched = ROUTE_ENTRY_MAP.find((r) => r.match(routePath));
  if (!matched) return '';

  const tags = [];
  if (matched.lcpPreload) {
    if (typeof matched.lcpPreload === 'string') {
      tags.push(`<link rel="preload" as="image" href="${matched.lcpPreload}" fetchpriority="high" />`);
    } else {
      tags.push(
        `<link rel="preload" as="image" type="${matched.lcpPreload.type}" imagesrcset="${matched.lcpPreload.imageSrcSet}" imagesizes="${matched.lcpPreload.imageSizes}" fetchpriority="high" />`
      );
    }
  }

  const { css, js } = collectChunkAssets(matched.entry);
  for (const href of css) {
    if (!rawTemplate.includes(href)) {
      const isBelowFoldHomeCss =
        routePath === '/' &&
        (href.includes('RefTestimonialSection') || href.includes('SeoFaqSection'));
      if (isBelowFoldHomeCss) {
        tags.push(
          `<link rel="stylesheet" crossorigin href="${href}" media="print" onload="this.media='all'" />`,
          `<noscript><link rel="stylesheet" crossorigin href="${href}" /></noscript>`
        );
      } else {
        tags.push(`<link rel="stylesheet" crossorigin href="${href}" />`);
      }
    }
  }
  for (const href of js) {
    if (!rawTemplate.includes(href)) {
      const isBelowFoldHomeJs =
        routePath === '/' &&
        (href.includes('ServicesPostHeroContent') ||
          href.includes('RefTestimonialSection') ||
          href.includes('SeoFaqSection'));
      if (!isBelowFoldHomeJs) {
        tags.push(`<link rel="modulepreload" crossorigin href="${href}" />`);
      }
    }
  }

  return tags.join('\n    ');
}

/**
 * Strip fallback homepage tags and generic hero image preload so each
 * prerendered route gets strictly one unique <title>, description,
 * canonical, robots, Open Graph, Twitter card block, and route-specific LCP preload.
 */
function stripStaticSeoTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="(?:description|robots|twitter:[^"]+)"[^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel="preload"\s+as="image"\s+href="\/hero-poster\.jpg"[^>]*\/?>\s*/gi, '')
    .replace(/<!--\s*Open Graph\s*-->\s*/gi, '')
    .replace(/<!--\s*Twitter \/ X\s*-->\s*/gi, '');
}

const cleanTemplate = stripStaticSeoTags(rawTemplate);
const serverEntryPath = path.join(ssrDir, 'entry-server.js');
const { getPrerenderPaths, renderRoute } = await import(pathToFileURL(serverEntryPath).href);

const paths = getPrerenderPaths();

for (const routePath of paths) {
  const { headTags, appHtml } = renderRoute(routePath);
  const routeExtras = buildRouteHeadExtras(routePath);
  const combinedHead = routeExtras ? `${routeExtras}\n    ${headTags}` : headTags;
  const pageHtml = cleanTemplate
    .replace('<!--seo-head-->', combinedHead)
    .replace('<!--app-html-->', appHtml);

  const outFile =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, routePath.replace(/^\/|\/$/g, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, pageHtml, 'utf-8');
  console.log(`Prerendered ${routePath} -> ${path.relative(rootDir, outFile)}`);
}

// Generate 404.html for GitHub Pages fallback with explicit noindex
const notFound = renderRoute('/404', { is404: true });
const notFoundHtml = cleanTemplate
  .replace('<!--seo-head-->', notFound.headTags)
  .replace('<!--app-html-->', notFound.appHtml);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
console.log('Prerendered /404 -> dist/404.html');

// Clean up temporary SSR build folder
fs.rmSync(ssrDir, { recursive: true, force: true });
