'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Words } from './Words'

type Skill = {key:string; name:string; group:string; description:string; path:string; color:string}

export default function Keyboard({skills}:{skills:Skill[]}){
  const area=useRef<HTMLDivElement>(null)
  const board=useRef<HTMLDivElement>(null)
  const [index,select]=useState(0)
  const [pressed,press]=useState(-1)
  const timer=useRef<number>(0)
  const reduced=useReducedMotion()
  const current=skills[index]

  useEffect(()=>{
    const root=area.current!, pad=board.current!
    let close=()=>{}, disposed=false
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      observer.disconnect()
      import('./keyscene').then(({mount})=>{
        if(!disposed)close=mount(pad)
      }).catch(()=>{ /* The HTML keys remain usable without WebGL. */ })
    },{rootMargin:'350px'})
    observer.observe(root)
    function type(e:KeyboardEvent){
      if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||e.isComposing||
         (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.matches('input,textarea,select'))))return
      const rect=pad.getBoundingClientRect()
      if(rect.top+rect.height/2<0 || rect.top+rect.height/2>innerHeight)return
      const i=skills.findIndex(s=>s.key===e.key.toUpperCase())
      if(i>=0){
        select(i);press(i)
        clearTimeout(timer.current)
        timer.current=window.setTimeout(()=>press(-1),170)
      }
    }
    window.addEventListener('keydown',type)
    return ()=>{disposed=true;close();observer.disconnect();clearTimeout(timer.current);window.removeEventListener('keydown',type)}
  },[skills])

  return <div className="instrument" ref={area}>
    <div className="pad" ref={board} role="group" aria-label="Technology keyboard">
      <canvas aria-hidden="true"/>
      {skills.map((s,i)=><button key={s.key} type="button"
        aria-label={s.name+' ('+s.key+')'} aria-pressed={i===index} aria-keyshortcuts={s.key}
        data-down={i===pressed} onClick={()=>select(i)}
        onPointerDown={()=>press(i)} onPointerUp={()=>press(-1)}
        onPointerCancel={()=>press(-1)} onPointerLeave={()=>press(-1)}>
        <span>{s.key}</span>
        <svg viewBox="0 0 24 24" fill={s.color} aria-hidden="true"><path d={s.path}/></svg>
      </button>)}
    </div>
    <div className="readout">
      <div aria-live="polite" aria-atomic="true">
        <motion.div key={current.key} initial={reduced?false:{opacity:0,y:7}} animate={{opacity:1,y:0}} transition={{duration:.2}}>
          <small>{current.key} / {current.group}</small>
          <h3 aria-label={current.name}>{Array.from(current.name).map((letter,i)=>
            <motion.span key={i} aria-hidden="true" initial={reduced?false:{opacity:0}}
              animate={{opacity:1}} transition={{duration:.03,delay:i*.032}}>{letter}</motion.span>)}</h3>
          <Words text={current.description} fast/>
        </motion.div>
      </div>
      <div className="instruction">Tap a key or type its letter.</div>
    </div>
  </div>
}
