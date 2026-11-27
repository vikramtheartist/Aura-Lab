/**
 * Resolve a public-folder asset path against Vite's configured `BASE_URL`
 * so assets work both locally and under a subpath (e.g. GitHub Pages `/Aura-Lab/`).
 */
export function assetUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
