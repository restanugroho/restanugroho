import { Layer as ParallaxLayer } from './Words'
function Flat({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={className}>{children}</div>
}
function Landscape() {
  return (
    <svg
      viewBox="0 0 900 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="900" height="500" fill="#badbf2" />
      <circle cx="629" cy="136" r="81" fill="#fff8da" />
      <path
        fill="#82acd2"
        d="M0 297L138 183 212 223 469 47 520 112 550 119 723 253 839 177 900 210V500H0Z"
      />
      <path
        fill="#f8fcff"
        d="M290 169L469 47 520 112 550 119 608 165 536 139 546 168 469 101 415 162 432 116Z"
      />
      <path
        fill="#39749e"
        d="M0 220L132 282 211 269 418 357 729 198 795 210 900 153V500H0Z"
      />
      <path fill="#103f55" d="M0 255Q320 420 530 350L900 246V500H0Z" />
      <path fill="#092e39" d="M0 304L509 448 900 300V500H0Z" />
      <path
        d="M280 510Q650 416 513 403T543 338T625 307"
        stroke="#ccff72"
        strokeWidth="6"
        fill="none"
        strokeDasharray="12 6"
      />
      <circle cx="625" cy="307" r="11" fill="#ccff72" />
    </svg>
  )
}

export default function Artwork({
  i,
  still = false,
}: {
  i: number
  still?: boolean
}) {
  const Layer = still ? Flat : ParallaxLayer
  return (
    <div className={'print p' + i} aria-hidden="true">
      {i === 0 ? (
        <>
          <Layer by={5} className="backdrop contours">
            <svg viewBox="0 0 840 500" preserveAspectRatio="xMidYMid slice">
              {Array.from({ length: 24 }, (_, j) => (
                <path
                  key={j}
                  fill="none"
                  stroke="#639b82"
                  strokeWidth="1.5"
                  transform={'translate(0 ' + (j * 26 - 400) + ')'}
                  d="M-20 380 Q30 200 170 320 T380 250 T660 140 T890 175"
                />
              ))}
              <path
                d="M-20 460 Q205 470 187 345 T290 238 T490 201 Q760 280 640 165 T740 82"
                stroke="#163f3e"
                fill="none"
                strokeWidth="5"
                strokeDasharray="12 7"
              />
              <circle cx="740" cy="82" r="14" fill="#163f3e" />
            </svg>
          </Layer>
          <Layer by={-9} className="device">
            <div className="phone">
              <Landscape />
              <strong>Ndaki</strong>
            </div>
          </Layer>
        </>
      ) : i === 1 ? (
        <>
          <Layer by={6} className="backdrop">
            <Landscape />
          </Layer>
          <Layer by={-15}>
            <strong>ndaki.</strong>
          </Layer>
        </>
      ) : i === 2 ? (
        <Layer className="fanLayer" by={-12}>
          <div className="fan">
            {Array.from({ length: 12 }, (_, j) => (
              <i key={j} style={{ transform: 'rotate(' + j * 15 + 'deg)' }} />
            ))}
          </div>
        </Layer>
      ) : i === 3 ? (
        <Layer by={-13}>
          <strong>
            anres<span>✳︎</span>
          </strong>
        </Layer>
      ) : (
        <>
          <div className="rings" />
          <Layer by={-12}>
            <strong>Yhoiki OS</strong>
          </Layer>
        </>
      )}
    </div>
  )
}
