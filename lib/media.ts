export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Path to an image copied from the original site's /wp-content/uploads/ folder. */
export function media(path: string): string {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  if (path.startsWith("/")) return `${basePath}${path}`; // files kept in public/
  return `${basePath}/media/${path.replace(/^\/+/, "")}`;
}

export function withBase(href: string): string {
  if (!href.startsWith("/")) return href;
  return `${basePath}${href}`;
}
