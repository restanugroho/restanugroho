import { projects } from './projects'
import { origin } from './site'
export default function sitemap() {
  return ['/', ...projects.map((p) => '/work/' + p.slug)].map((path) => ({
    url: origin + path,
  }))
}
