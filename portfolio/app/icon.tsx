import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const size = { width: 128, height: 128 }
export const contentType = 'image/png'

export default async function Icon() {
  const portrait = await readFile(join(process.cwd(), 'images', 'resta-2110.png'))
  return new ImageResponse(
    <div style={{ display: 'flex', width: 128, height: 128, borderRadius: '50%', overflow: 'hidden', background: '#154aff' }}>
      <img alt="" src={`data:image/png;base64,${portrait.toString('base64')}`}
        width={116} height={204} style={{ position: 'absolute', left: 8, top: 3 }} />
    </div>,
    size
  )
}
