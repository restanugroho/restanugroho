import { ImageResponse } from 'next/og'
export const size = { width: 1200, height: 630 }
export const alt = 'Resta Nugroho — Software Engineer & Graphic Designer'
export default function Cover() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        padding: '66px 80px',
        background: '#154aff',
        color: 'white',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 32,
        }}
      >
        <b>resta</b>
        <span>Salatiga, Indonesia</span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          fontSize: 139,
          fontWeight: 700,
          letterSpacing: '-9px',
        }}
      >
        Resta Nugroho
        <svg width="102" height="102" viewBox="0 0 64 64">
          <path
            stroke="#caff85"
            strokeWidth="6"
            d="M32 7v50M7 32h50M14 14l36 36M14 50l36-36"
          />
        </svg>
      </div>
      <div style={{ display: 'flex', fontSize: 42, letterSpacing: '-1px' }}>
        Software Engineer &amp; Graphic Designer
      </div>
    </div>,
    size,
  )
}
