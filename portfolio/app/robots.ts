import { origin, preview } from './site'
export default function robots() {
  return preview
    ? { rules: { userAgent: '*', disallow: '/' } }
    : {
        rules: { userAgent: '*', allow: '/' },
        sitemap: origin + '/sitemap.xml',
      }
}
