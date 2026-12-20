'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Adapted from Naresh Khatri's SmoothScroll, see THIRD_PARTY.txt.
export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({autoRaf:false, duration:.82, anchors:true})
      lenis.on('scroll', ScrollTrigger.update)
      const raf = (seconds:number) => lenis.raf(seconds * 1000)
      gsap.ticker.add(raf)
      gsap.from('h1 span', {yPercent:106, stagger:.09, duration:.85, ease:'power4.out'})
      gsap.utils.toArray<HTMLElement>('.print').forEach(el => {
        gsap.from(el,{clipPath:'inset(12% 0 0 0)',duration:.8,ease:'power3.out',
          scrollTrigger:{trigger:el,start:'top 95%',once:true}})
      })
      return () => { gsap.ticker.remove(raf); lenis.destroy() }
    })
    return () => media.revert()
  },[])
  return null
}

export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    let closed = false, cleanup = () => {}
    import('three').then(T => {
      if (closed || !canvas.getContext('webgl2',{alpha:true,antialias:true})) return
      const renderer = new T.WebGLRenderer({canvas,alpha:true,antialias:true})
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
      const scene = new T.Scene()
      const camera = new T.OrthographicCamera(-2,2,2,-2,.1,20)
      camera.position.z=7
      const geo = new T.TorusKnotGeometry(.95,.375,1344,36,2,3)
      const pos = geo.attributes.position, normals = geo.attributes.normal
      // Flute the porcelain surface along the knot.
      for(let i=0;i<pos.count;i++){
        const t = Math.floor(i/37)*Math.PI*2/1344
        const d = .022*Math.cos(168*t) + .03*Math.sin(6*t)
        pos.setXYZ(i,pos.getX(i)+d*normals.getX(i),pos.getY(i)+d*normals.getY(i),pos.getZ(i)+d*normals.getZ(i))
      }
      geo.computeVertexNormals()
      const mat = new T.MeshStandardMaterial({color:0xf6faff,roughness:.49})
      const mesh = new T.Mesh(geo,mat)
      scene.add(mesh,new T.HemisphereLight(0xe2efff,0x345cf5,1.26))
      for(const [x,y,z,color,power] of [[-3,5,3,0xffffff,3.2],[3,-1,-3,0xffffff,4],[3,0,2,0x779aff,.95]]){
        const light=new T.DirectionalLight(color,power)
        light.position.set(x,y,z)
        scene.add(light)
      }
      let x=0,y=0,frame=0,visible=false,last=0,spin=.24
      let drag=false,px=0,py=0,targetX=0,targetY=0
      const reduced=matchMedia('(prefers-reduced-motion: reduce)')
      function draw(time:number){
        if(!visible)return
        if(!reduced.matches)frame=requestAnimationFrame(draw)
        const dt=last?Math.min(50,time-last):16
        last=time
        const ease=reduced.matches?1:1-Math.exp(-dt/105)
        x+=(targetX-x)*ease
        y+=(targetY-y)*ease
        if(!drag&&!reduced.matches)spin+=dt*.000063
        mesh.rotation.set(.27+y,-.28+x,spin)
        renderer.render(scene,camera)
        canvas.style.opacity='1'
      }
      function restart(){cancelAnimationFrame(frame);last=0;draw(performance.now())}
      const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;restart()})
      io.observe(canvas)
      const ro=new ResizeObserver(()=>{renderer.setSize(canvas.clientWidth,canvas.clientWidth,false);restart()})
      ro.observe(canvas)
      function start(e:PointerEvent){
        if(!e.isPrimary)return
        drag=true;px=e.clientX;py=e.clientY
        canvas.setPointerCapture(e.pointerId)
      }
      function move(e:PointerEvent){
        if(!e.isPrimary||!drag)return
        targetX+=(e.clientX-px)*.012
        targetY+=(e.clientY-py)*.012
        px=e.clientX;py=e.clientY
        if(reduced.matches)restart()
      }
      function stop(){drag=false}
      function rotate(e:KeyboardEvent){
        if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
        e.preventDefault()
        if(e.key==='ArrowLeft'||e.key==='ArrowRight')targetX+=e.key==='ArrowLeft'?-.35:.35
        else targetY+=e.key==='ArrowUp'?-.35:.35
        if(reduced.matches)restart()
      }
      canvas.addEventListener('keydown',rotate)
      canvas.addEventListener('pointerdown',start)
      canvas.addEventListener('pointermove',move)
      canvas.addEventListener('lostpointercapture',stop)
      reduced.addEventListener('change',restart)
      cleanup=()=>{
        io.disconnect();ro.disconnect();cancelAnimationFrame(frame)
        canvas.removeEventListener('keydown',rotate)
        canvas.removeEventListener('pointerdown',start)
        canvas.removeEventListener('pointermove',move)
        canvas.removeEventListener('lostpointercapture',stop)
        reduced.removeEventListener('change',restart)
        geo.dispose();mat.dispose();renderer.dispose()
      }
    }).catch(()=>{ /* Keep the static sculpture. */ })
    return ()=>{closed=true;cleanup()}
  },[])
  return <div className="object"><canvas ref={ref} tabIndex={0} aria-label="Rotate the sculpture by dragging or using the arrow keys"/></div>
}
