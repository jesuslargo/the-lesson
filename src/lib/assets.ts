/** Prefix a public-folder path with Vite's base (e.g. /the-lesson/ on GitHub Pages). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL
  const clean = path.replace(/^\//, '')
  return `${base}${clean}`
}
