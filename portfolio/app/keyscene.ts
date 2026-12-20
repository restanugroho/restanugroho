import * as T from 'three'

import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// A tapered mechanical keycap with a cylindrical dish across its top.
function makeKeycap() {
  const geometry = new RoundedBoxGeometry(.92, .88, .44, 3, .075)
  const vertices = geometry.getAttribute('position')
  const colors: number[] = []
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), y = vertices.getY(i), z = vertices.getZ(i)
    const t = T.MathUtils.clamp((z + .22) / .44, 0, 1)
    const dish = Math.max(0, 1 - (x / .42) ** 2) * .053 * t ** 6
    vertices.setXYZ(i, x * (1 - .18 * t), y * (1 - .14 * t) + .024 * t, z - dish)
    const ao = .32 + .68 * Math.sqrt(t)
    colors.push(ao, ao, ao)
  }
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return geometry
}

// Each horizontal ring defines the half-width, half-depth, corner cut and height.
type Ring = [number, number, number, number]
function shell(profile: Ring[]) {
  const faces: number[] = []
  let lower: number[][] = []
  for (const [w, h, c, z] of profile) {
    const ring = [[-w+c,-h,z],[w-c,-h,z],[w,-h+c,z],[w,h-c,z],
      [w-c,h,z],[-w+c,h,z],[-w,h-c,z],[-w,-h+c,z]]
    if (lower.length) {
      for (let i = 0; i < 8; i++) {
        const j = (i+1)%8
        faces.push(...lower[i], ...lower[j], ...ring[j], ...lower[i], ...ring[j], ...ring[i])
      }
    }
    lower = ring
  }
  for (let i = 1; i < 7; i++) faces.push(...lower[0], ...lower[i], ...lower[i+1])
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(faces, 3))
  geometry.computeVertexNormals()
  return geometry
}

export function mount(pad: HTMLDivElement) {
  const canvas = pad.querySelector('canvas')!
  if (!canvas.getContext('webgl2', { alpha: true, antialias: true })) return () => {}
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-3.65, 3.65, 2.05, -2.05, .1, 40)
  camera.position.z = 12
  const board = new T.Group()
  scene.add(board, new T.HemisphereLight(0xfffcf6, 0x8293b4, 1.55))
  const light = new T.DirectionalLight(0xfffcf4, 1.95)
  light.position.set(-4, 6, 7)
  const rim = new T.DirectionalLight(0xa2bfff, 2.8)
  rim.position.set(4, -1, -3)
  scene.add(light, rim)

  function part(geometry: T.BufferGeometry, color: number, metalness = .04) {
    const mesh = new T.Mesh(geometry, new T.MeshStandardMaterial({ color, metalness, roughness: .44 }))
    board.add(mesh)
    return mesh
  }
  // Graphite chassis, machined bevel, and a dark recessed switch plate.
  part(shell([[3.08,1.58,.1,-.38],[3.2,1.7,.15,-.27],[3.2,1.7,.15,-.07],
    [3.15,1.65,.11,-.02]]), 0x1d2230, .28)
  part(shell([[3.16,1.66,.11,-.025],[3.16,1.66,.11,.085],[3.125,1.625,.1,.12]]), 0x515968, .25)
  part(shell([[3.05,1.55,.065,.12],[3.05,1.55,.065,.125]]), 0x080a10)
  const cap = makeKeycap()
  const keys = Array.from(pad.querySelectorAll('button'), (button, i) => {
    const mesh = part(cap, 0xf2f1eb)
    mesh.material.vertexColors = true
    mesh.position.set(i % 6 - 2.5, .91 - Math.floor(i / 6), .37)
    mesh.rotation.x = [.08, .015, -.055][Math.floor(i / 6)]
    return { button, mesh, icon: button.querySelector('svg')!, origin: mesh.position.clone() }
  })

  // Use the stationary pad as the pointer reference, independent of the key motion.
  const rest = -.4
  board.rotation.set(rest, 0, 0, 'YXZ')
  board.position.y = -.14
  board.updateMatrixWorld()
  camera.updateMatrixWorld()
  const point = new T.Vector3()
  let pitch = rest, yaw = 0
  let drag: { x: number; y: number; id: number } | null = null
  let dragging = false
  function follow(e: PointerEvent) {
    if (reduced.matches || (e.pointerType !== 'mouse' && !drag)) return
    if (drag && !dragging && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) {
      dragging = true
      if (pad.hasPointerCapture(e.pointerId) || e.buttons) pad.setPointerCapture(e.pointerId)
    }
    const rect = pad.getBoundingClientRect()
    const x = T.MathUtils.clamp((e.clientX - rect.left) / rect.width * 2 - 1, -1, 1)
    const y = T.MathUtils.clamp((e.clientY - rect.top) / rect.height * 2 - 1, -1, 1)
    pitch = rest + y * (dragging ? .31 : .135)
    yaw = x * (dragging ? .46 : .23)
    wake()
  }
  function start(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0 || reduced.matches) return
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId }
    follow(e)
  }
  function reset() {
    drag = null
    dragging = false
    pitch = rest
    yaw = 0
    wake()
  }
  function end(e: PointerEvent) {
    if (drag?.id !== e.pointerId) return
    reset()
    if (e.pointerType === 'mouse' && pad.matches(':hover')) follow(e)
  }
  let frame = 0, visible = false, lastTime = 0, unit = 1
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  function draw(now: number) {
    frame = 0
    if (!visible) return
    const dt = lastTime ? Math.min(40, now - lastTime) : 16
    lastTime = now
    const blend = reduced.matches ? 1 : 1 - Math.exp(-dt / 105)
    board.rotation.x += (pitch - board.rotation.x) * blend
    board.rotation.y += (yaw - board.rotation.y) * blend
    let moving = Math.abs(pitch - board.rotation.x) + Math.abs(yaw - board.rotation.y) > .00025
    if (!moving) board.rotation.set(pitch, yaw, 0)
    board.updateMatrixWorld()
    const m = board.matrixWorld.elements
    const plane = 'matrix(' + [m[0], -m[1], -m[4], m[5], 0, 0].join(',') + ')'
    for (const { button, mesh, icon, origin } of keys) {
      // Keep the spring within the clearance between adjacent keycaps.
      const dx = .065 * Math.tanh(Number(button.dataset.pullX ?? 0) / (unit * .12))
      const dy = .07 * Math.tanh(Number(button.dataset.pullY ?? 0) / (unit * .12))
      mesh.position.x = origin.x + dx
      mesh.position.y = origin.y - dy / Math.cos(board.rotation.x)
      const down = button.dataset.down === 'true'
      const active = button.getAttribute('aria-pressed') === 'true'
      const target = down ? .218 : active ? .425 : .37
      const ease = reduced.matches ? 1 : 1 - Math.exp(-dt / (down ? 26 : 47))
      mesh.position.z += (target - mesh.position.z) * ease
      if (Math.abs(target - mesh.position.z) > .001) moving = true
      else mesh.position.z = target
      mesh.material.color.setHex(active ? 0x164cff : 0xf1f0ea)
      // Project the hit area without magnetic displacement so hover never feeds back.
      point.set(origin.x, origin.y + .024, origin.z + .17).applyMatrix4(board.matrixWorld)
      const transform = 'translate(-50%, -50%) translate3d(' + point.x * unit + 'px,' + -point.y * unit + 'px,0) ' + plane
      if (button.style.transform !== transform) button.style.transform = transform
      const depth = mesh.position.z - origin.z
      const shiftX = dx + depth * Math.tan(board.rotation.y) / Math.cos(board.rotation.x)
      const shiftY = (dy + depth * Math.sin(board.rotation.x)) / Math.cos(board.rotation.x)
      icon.style.transform = 'translate(' + shiftX * unit + 'px,' + shiftY * unit + 'px)'
    }
    renderer.render(scene, camera)
    pad.classList.add('enhanced')
    if (moving) wake()
    else lastTime = 0
  }
  function wake() {
    if (!frame && visible) frame = requestAnimationFrame(draw)
  }
  const resize = new ResizeObserver(() => {
    unit = pad.clientWidth / 7.3
    renderer.setPixelRatio(Math.min(1.5, devicePixelRatio))
    renderer.setSize(pad.clientWidth, pad.clientHeight, false)
    wake()
  })
  resize.observe(pad)
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    wake()
  })
  io.observe(pad)
  const changes = new MutationObserver(wake)
  changes.observe(pad, { subtree: true, attributeFilter: ['data-down','aria-pressed','data-pull-x','data-pull-y'] })
  pad.addEventListener('pointermove', follow)
  pad.addEventListener('pointerdown', start)
  pad.addEventListener('pointerup', end)
  pad.addEventListener('pointercancel', reset)
  pad.addEventListener('pointerleave', reset)
  reduced.addEventListener('change', reset)
  window.addEventListener('blur', reset)
  return () => {
    pad.removeEventListener('pointermove', follow)
    pad.removeEventListener('pointerdown', start)
    pad.removeEventListener('pointerup', end)
    pad.removeEventListener('pointercancel', reset)
    pad.removeEventListener('pointerleave', reset)
    reduced.removeEventListener('change', reset)
    window.removeEventListener('blur', reset)
    io.disconnect()
    resize.disconnect()
    changes.disconnect()
    cancelAnimationFrame(frame)
    pad.classList.remove('enhanced')
    keys.forEach(({button, icon}) => { button.removeAttribute('style'); icon.style.removeProperty('transform') })
    board.children.forEach(mesh => {
      if (mesh instanceof T.Mesh) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
    })
    renderer.dispose()
  }
}
