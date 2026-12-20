import { ImageResponse } from 'next/og'
import { projects } from '../../projects'
import { notFound } from 'next/navigation'

export const size = { width: 1200, height: 630 }
export const alt = 'Selected work by Resta Nugroho'
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}
export default async function Cover({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) notFound()
  const p = projects[i]
  const [bg, ink] = [
    ['#bdeac7', '#123c38'],
    ['#badbf2', '#103f55'],
    ['#1622a1', '#caff85'],
    ['#ff8551', '#271455'],
    ['#091739', '#fafbff'],
  ][i]
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: bg,
        color: ink,
        padding: '65px 75px',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 35,
        }}
      >
        <span>Resta Nugroho</span>
        <span>0{i + 1} / 05</span>
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: p.name.length > 18 ? 100 : 115,
          letterSpacing: '-6px',
          lineHeight: 1.02,
          fontWeight: 700,
        }}
      >
        {p.name}
      </div>
      <span style={{ fontSize: 40 }}>{p.type}</span>
    </div>,
    size,
  )
}
