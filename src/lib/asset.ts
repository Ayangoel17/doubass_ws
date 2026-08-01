/**
 * Prefix for files served out of /public.
 *
 * Next rewrites its own bundles for `basePath` automatically, but raw string
 * paths in `<img src>` / `<video src>` are ours to handle — hence this helper.
 * Empty in dev, "/doubass_ws" on GitHub Pages.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** asset("/media/x.jpg") -> "/doubass_ws/media/x.jpg" when deployed. */
export function asset(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path)) return path; // already absolute
  return `${BASE_PATH}${path}`;
}
