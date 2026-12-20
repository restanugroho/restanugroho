import { notFound } from 'next/navigation'
import { projects } from '../../projects'
import Artwork from '../../Artwork'
import styles from './work.module.css'
export const dynamicParams = false
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}
type Props = { params: Promise<{ slug: string }> }
async function lookup({ params }: Props) {
  const { slug } = await params
  return projects.find((p) => p.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const { slug, name, description } = await lookup(props)
  const url = '/work/' + slug
  return {
    title: name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: name + ' — Resta Nugroho',
      description,
      url,
      type: 'article',
    },
  }
}
export default async function Project(props: Props) {
  const p = await lookup(props)
  const i = projects.indexOf(p)
  const next = projects[(i + 1) % projects.length]
  return (
    <main className={styles.case}>
      <nav aria-label="Portfolio">
        <a href="/#work">← All projects</a>
        <a href="/#contact">Let’s talk ↗</a>
      </nav>
      <div className={styles.grid}>
        <section>
          <small>
            0{i + 1} / {p.type}
          </small>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <a
            className={styles.action}
            href={
              p.url
                ? 'https://' + p.url
                : 'mailto:restanugroho21@gmail.com?subject=Ndaki%20Mobile%20App'
            }
            target={p.url ? '_blank' : undefined}
            rel="noreferrer"
          >
            {p.url ? 'Visit ' + p.url : 'Ask about Ndaki'} ↗
          </a>
        </section>
        <div className={styles.cover}>
          <Artwork i={i} still />
        </div>
      </div>
      <div className={styles.info}>
        <section>
          <h2>{p.heading}</h2>
          <p>{p.story}</p>
        </section>
        <aside>
          <small>Project focus</small>
          <ul>
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>
      </div>
      <a className={styles.next} href={'/work/' + next.slug}>
        <small>Next project</small>
        {next.name} →
      </a>
    </main>
  )
}
