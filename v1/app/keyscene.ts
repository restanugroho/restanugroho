import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { layout } from './keylayout'

export function mount(pad: HTMLDivElement) {
  const canvas = pad.querySelector('canvas')!
  if (!canvas.getContext('webgl2', { alpha: true, antialias: true }))
    return () => {}
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(22, 2.36, 0.1, 70)
  const group = new T.Group()
  scene.add(group, new T.HemisphereLight(0xfffaff, 0x7c92d5, 1.42))
  const light = new T.DirectionalLight(0xfff9ec, 2.15)
  light.position.set(-4, 7, 5)
  const rim = new T.DirectionalLight(0x9aaaff, 1.2)
  rim.position.set(3, -2, -1)
  scene.add(light, rim)
  function part(
    geo: T.BufferGeometry,
    color: number,
    z: number,
    metalness = 0.04,
  ) {
    const mesh = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({ color, metalness, roughness: 0.52 }),
    )
    mesh.position.z = z
    group.add(mesh)
    return mesh
  }
  const body = part(
    new RoundedBoxGeometry(17.17, 7.16, 0.64, 4, 0.27),
    0x132451,
    -0.54,
    0.32,
  )
  const plate = part(
    new RoundedBoxGeometry(17.15, 7.13, 0.32, 3, 0.15),
    0x294685,
    -0.2,
    0.25,
  )
  const bed = part(
    new RoundedBoxGeometry(16.48, 6.51, 0.11, 2, 0.055),
    0x080f27,
    -0.045,
  )
  // Gently tapered, dished keycaps with a different pitch for each row.
  const molds = new Map<number, T.BufferGeometry>()
  function mold(w: number) {
    if (molds.has(w)) return molds.get(w)!
    const g = new RoundedBoxGeometry(w - 0.048, 0.954, 0.47, 3, 0.088)
    const v = g.attributes.position
    for (let i = 0; i < v.count; i++) {
      const top = (v.getZ(i) + 0.235) / 0.47
      v.setXYZ(
        i,
        v.getX(i) * (1 - (0.146 * top) / w),
        v.getY(i) * (1 - 0.19 * top),
        v.getZ(i) - 0.034 * top * (1 - (v.getY(i) * 2) ** 2),
      )
    }
    g.computeVertexNormals()
    molds.set(w, g)
    return g
  }
  const els = Array.from(pad.querySelectorAll<HTMLElement>('[data-cap]'))
  const keys = layout.map(({ label, width, x, y, row }, i) => {
    const el = els[i],
      dial = label === 'Dial'
    const color =
      label === 'Esc'
        ? 0xb6f654
        : el.tagName === 'BUTTON'
          ? 0xf4f6ff
          : ['Enter', '↑', '←', '↓', '→', 'resta ✳'].includes(label)
            ? 0x184af5
            : row === 0 && ['F5', 'F6', 'F7', 'F8'].includes(label)
              ? 0x7994dc
              : label.length > 1
                ? 0x93ade5
                : 0xcbd9f8
    const mesh = part(
      dial
        ? new T.CylinderGeometry(0.462, 0.462, 0.58, 56, 1, false).rotateX(
            Math.PI / 2,
          )
        : mold(width),
      color,
      0.29,
      dial ? 0.55 : 0.03,
    )
    mesh.position.set(x, y, 0.29)
    mesh.rotation.x = [0.095, 0.075, 0.03, 0, -0.058, -0.087][row]
    if (dial) {
      const top = part(
        new T.CylinderGeometry(0.397, 0.397, 0.035, 56).rotateX(Math.PI / 2),
        0x24386a,
        0.29,
        0.4,
      )
      mesh.add(top)
    }
    return { mesh, el, x, y, dial, color, width, row }
  })
  const point = new T.Vector3()
  const media = matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0,
    height = 0,
    frame = 0,
    visible = false,
    rx = 0,
    ry = 0,
    tilt = 0,
    yaw = 0,
    lift = 0,
    progress = 1
  function draw() {
    frame = 0
    if (!width || !visible) return
    const reduced = media.matches
    const target = pad.dataset.open === 'true' ? 1 : 0
    const ease = reduced ? 1 : 0.17
    lift += (target - lift) * ease
    tilt += (rx - tilt) * ease
    yaw += (ry - yaw) * ease
    let again =
      Math.abs(lift - target) + Math.abs(tilt - rx) + Math.abs(yaw - ry) >
      0.0006
    const travel = reduced ? 0 : 1 - progress
    camera.position.set(
      -travel * 3,
      travel * 1.4,
      20.45 + lift * 3.6 - travel * 6.7,
    )
    camera.lookAt(0, 0, 0)
    group.rotation.set(
      -0.38 + tilt - lift * 0.42 - travel * 0.38,
      yaw + travel * 0.24,
      -0.022 - lift * 0.032,
    )
    group.position.y = 0.15 - lift * 0.32
    body.position.z = -0.54 - lift * 1.16
    plate.position.z = -0.2 - lift * 0.48
    bed.position.z = -0.045
    const scale = 20.45 / camera.position.z
    for (const { mesh, el, color, dial, row, x, y } of keys) {
      const active = el.getAttribute('aria-pressed') === 'true'
      const hover = el.matches('button:hover,button:focus-visible')
      const z =
        (dial ? 0.38 : 0.299) +
        (row === 0 ? 0.025 : 0) +
        lift * 1.5 +
        (el.dataset.down === 'true' ? -0.178 : hover ? 0.068 : 0)
      mesh.position.set(
        x * (1 + 0.062 * lift),
        y * (1 + 0.05 * lift),
        mesh.position.z + (z - mesh.position.z) * (reduced ? 1 : 0.34),
      )
      mesh.material.color.setHex(
        !dial && active ? 0xbaff60 : hover ? 0x80c6ff : color,
      )
      if (Math.abs(mesh.position.z - z) > 0.001) again = true
    }
    renderer.render(scene, camera)
    for (const { mesh, el, dial } of keys) {
      point
        .set(0, 0, dial ? 0.325 : 0.215)
        .applyMatrix4(mesh.matrixWorld)
        .project(camera)
      const ratio = scale * (1 - point.y * 0.055)
      const transform =
        'translate3d(' +
        (((point.x + 1) * width) / 2).toFixed(2) +
        'px,' +
        (((1 - point.y) * height) / 2).toFixed(2) +
        'px,0) translate(-50%,-50%) rotate(-1.3deg) scale(' +
        ratio.toFixed(3) +
        ',' +
        (ratio * (1 - 0.24 * lift)).toFixed(3) +
        ')'
      if (el.style.transform !== transform) el.style.transform = transform
    }
    pad.classList.add('enhanced')
    if (again) wake()
  }
  function wake() {
    if (!frame && visible) frame = requestAnimationFrame(draw)
  }
  function scroll() {
    if (!visible) return
    const top = pad.getBoundingClientRect().top
    const p = Math.max(
      0,
      Math.min(
        1,
        (innerHeight - top) / Math.min(innerHeight * 0.44, height * 0.7),
      ),
    )
    const next = 1 - (1 - p) ** 3
    if (progress !== next || !pad.classList.contains('enhanced')) wake()
    progress = next
  }
  function hover(e: PointerEvent) {
    if (!media.matches && e.pointerType === 'mouse') {
      const b = pad.getBoundingClientRect()
      rx = ((e.clientY - b.top) / height - 0.5) * 0.105
      ry = ((e.clientX - b.left) / width - 0.5) * 0.11
    }
    wake()
  }
  function reset() {
    rx = ry = 0
    wake()
  }
  const changes = new MutationObserver(wake)
  changes.observe(pad, {
    subtree: true,
    attributes: true,
    attributeFilter: ['data-down', 'aria-pressed', 'data-open'],
  })
  const resize = new ResizeObserver(() => {
    width = pad.clientWidth
    height = pad.clientHeight
    renderer.setPixelRatio(Math.min(2, devicePixelRatio))
    renderer.setSize(width, height, false)
    scroll()
    wake()
  })
  resize.observe(pad)
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    scroll()
    wake()
  })
  io.observe(pad)
  window.addEventListener('scroll', scroll, { passive: true })
  pad.addEventListener('pointermove', hover)
  pad.addEventListener('pointerleave', reset)
  pad.addEventListener('focusin', wake)
  pad.addEventListener('focusout', wake)
  media.addEventListener('change', reset)
  return () => {
    io.disconnect()
    resize.disconnect()
    changes.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', scroll)
    pad.removeEventListener('pointermove', hover)
    pad.removeEventListener('pointerleave', reset)
    pad.removeEventListener('focusin', wake)
    pad.removeEventListener('focusout', wake)
    media.removeEventListener('change', reset)
    pad.classList.remove('enhanced')
    els.forEach((el) => (el.style.transform = ''))
    scene.traverse((m) => {
      if (m instanceof T.Mesh) {
        m.geometry.dispose()
        m.material.dispose()
      }
    })
    renderer.dispose()
  }
}
