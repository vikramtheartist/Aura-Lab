import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html missing — run client vite build first.');
}

const rawTemplate = fs.readFileSync(templatePath, 'utf-8');

/**
 * Strip fallback homepage tags so each prerendered route gets strictly
 * one unique <title>, description, canonical, robots, Open Graph, and Twitter card block.
 */
function stripStaticSeoTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="(?:description|robots|twitter:[^"]+)"[^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>\s*/gi, '')
    .replace(/<!--\s*Open Graph\s*-->\s*/gi, '')
    .replace(/<!--\s*Twitter \/ X\s*-->\s*/gi, '');
}

const cleanTemplate = stripStaticSeoTags(rawTemplate);
const serverEntryPath = path.join(ssrDir, 'entry-server.js');
const { getPrerenderPaths, renderRoute } = await import(pathToFileURL(serverEntryPath).href);

const paths = getPrerenderPaths();

for (const routePath of paths) {
  const { headTags, appHtml } = renderRoute(routePath);
  const pageHtml = cleanTemplate
    .replace('<!--seo-head-->', headTags)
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
