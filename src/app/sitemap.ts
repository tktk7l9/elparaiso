import type { MetadataRoute } from 'next'
import { siteUrl } from 'src/lib/site'

// The pages worth finding from a search. Left out: /projects (coming soon), /store (the store is
// another site) and /melodies/playlist (same content as /melodies, which is its canonical page).
const PATHS = ['', '/about', '/melodies', '/library', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${siteUrl}${path}` }))
}
