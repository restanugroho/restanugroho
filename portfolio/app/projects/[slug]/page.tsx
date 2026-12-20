import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '../../projects'
import styles from './page.module.css'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject({ params }: Props) {
  const { slug } = await params
  return projects.find(item => item.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props)
  return { title: project.name + ' • Resta Nugroho', description: project.summary }
}

export default async function Project(props: Props) {
  const project = await getProject(props)
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  return (
    <main className={styles.page}>
      <nav>
        <Link href={`/#work-${project.slug}`}>← Back to projects</Link>
        <span>0{index + 1} / 0{projects.length}</span>
      </nav>
      <h1>{project.name}</h1>
      <div className={styles.intro}>
        <Image src={project.thumbnail} alt={project.name + ' website'} sizes="(max-width: 800px) 90vw, 50vw" priority />
        <div>
          <h2>My Contribution</h2>
          <strong>{project.role}</strong>
          <p>{project.summary}</p>
          <a href={project.href} target="_blank" rel="noopener noreferrer">Visit Project ↗</a>
        </div>
      </div>
      {project.work.map(([title, text], i) => (
        <section key={title}>
          <span>0{i + 1}</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <footer><Link href={`/projects/${next.slug}`}>Next project · {next.name} →</Link></footer>
    </main>
  )
}
