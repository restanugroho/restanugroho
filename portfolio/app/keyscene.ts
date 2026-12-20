import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Orthographic camera keeps each HTML button aligned with its physical cap.
export function mount(pad:HTMLDivElement){
  const canvas=pad.querySelector('canvas')!
  if(!canvas.getContext('webgl2',{alpha:true,antialias:true}))return ()=>{}
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-3.45,3.45,2.07,-2.07,.1,30)
  camera.position.z=10
  const group=new T.Group()
  scene.add(group,new T.HemisphereLight(0xffffff,0xadc0ff,1.72))
  const light=new T.DirectionalLight(0xfffcf5,2.04)
  light.position.set(-3,5,4)
  scene.add(light)
  const rim=new T.DirectionalLight(0x819aff,1.25)
  rim.position.set(4,0,1)
  scene.add(rim)
  const base=new T.Mesh(new RoundedBoxGeometry(6.45,3.68,.44,4,.19),new T.MeshStandardMaterial({color:0x1434b4}))
  base.position.set(0,.08,-.28)
  const tray=new T.Mesh(new RoundedBoxGeometry(6.17,3.32,.09,3,.04),new T.MeshStandardMaterial({color:0x0b1f65}))
  tray.position.set(0,.075,-.05)
  group.add(base,tray)
  const shape=new RoundedBoxGeometry(.951,.951,.41,4,.105)
  const buttons=Array.from(pad.querySelectorAll('button'))
  const caps=buttons.map((button,i)=>{
    const mesh=new T.Mesh(shape,new T.MeshStandardMaterial({roughness:.73}))
    mesh.position.set(i%6-2.5,1-Math.floor(i/6),.185)
    group.add(mesh)
    return {mesh,button}
  })
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const point=new T.Vector3()
  let x=0,y=0,frame=0,visible=false,dx=0,dy=0
  let width=0,height=0
  function draw(){
    frame=0
    if(!visible)return
    const ease=reduced.matches?1:.19
    dx+=(x-dx)*ease;dy+=(y-dy)*ease
    group.rotation.set(-.42+dy,dx,-.038)
    let again=Math.abs(dx-x)+Math.abs(dy-y)>.0005
    for(const {mesh,button} of caps){
      const selected=button.getAttribute('aria-pressed')==='true'
      const down=button.dataset.down==='true'
      const hover=button.matches(':hover,:focus-visible')
      const target=down ? .035 : hover ? .26 : .185
      mesh.position.z+=(target-mesh.position.z)*(reduced.matches?1:.36)
      mesh.material.color.setHex(selected?0xb8ff60:hover?0x96caff:0xe6eeff)
      if(Math.abs(mesh.position.z-target)>.001)again=true
    }
    renderer.render(scene,camera)
    caps.forEach(({mesh,button})=>{
      point.set(0,0,.205).applyMatrix4(mesh.matrixWorld).project(camera)
      button.style.transform='translate3d('+((point.x+1)*width/2)+'px,'+((1-point.y)*height/2)+'px,0) translate(-50%,-50%) rotate(-2.2deg)'
    })
    pad.classList.add('enhanced')
    if(again)wake()
  }
  function wake(){if(!frame&&visible)frame=requestAnimationFrame(draw)}
  function pointAt(e:PointerEvent){
    if(!reduced.matches && e.pointerType==='mouse'){
      const rect=pad.getBoundingClientRect()
      x=((e.clientX-rect.left)/width-.5)*.19
      y=((e.clientY-rect.top)/height-.5)*.13
    }
    wake()
  }
  function reset(){x=y=0;wake()}
  const changes=new MutationObserver(wake)
  changes.observe(pad,{subtree:true,attributes:true,attributeFilter:['data-down','aria-pressed']})
  const resize=new ResizeObserver(()=>{
    width=pad.clientWidth;height=pad.clientHeight
    renderer.setPixelRatio(Math.min(2,devicePixelRatio))
    renderer.setSize(width,height,false);wake()
  })
  resize.observe(pad)
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()})
  io.observe(pad)
  pad.addEventListener('pointermove',pointAt)
  pad.addEventListener('pointerleave',reset)
  pad.addEventListener('focusin',wake)
  pad.addEventListener('focusout',wake)
  reduced.addEventListener('change',reset)
  return ()=>{
    io.disconnect();resize.disconnect();changes.disconnect();cancelAnimationFrame(frame)
    pad.removeEventListener('pointermove',pointAt)
    pad.removeEventListener('pointerleave',reset)
    pad.removeEventListener('focusin',wake)
    pad.removeEventListener('focusout',wake)
    reduced.removeEventListener('change',reset)
    pad.classList.remove('enhanced')
    caps.forEach(({button,mesh})=>{button.style.transform='';mesh.material.dispose()})
    shape.dispose();base.geometry.dispose();tray.geometry.dispose()
    base.material.dispose();tray.material.dispose();renderer.dispose()
  }
}
