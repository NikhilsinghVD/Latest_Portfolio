import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useAppDispatch } from '../app/hooks'
import { closeSection } from '../features/portfolio/portfolioSlice'
import type { PortfolioSection } from './options'
import { useAppSelector } from '../app/hooks'
import { copy } from '../i18n'

export function PortfolioDialog({section}:{section:PortfolioSection}){
  const dispatch=useAppDispatch();const panelRef=useRef<HTMLDivElement>(null);const Icon=section.icon;const language=useAppSelector(state=>state.portfolio.language)
  useEffect(()=>{const keydown=(event:KeyboardEvent)=>event.key==='Escape'&&dispatch(closeSection());document.addEventListener('keydown',keydown);document.body.style.overflow='hidden';panelRef.current?.focus();return()=>{document.removeEventListener('keydown',keydown);document.body.style.overflow=''}},[dispatch])
  return <motion.div className="dialog-backdrop" role="presentation" onMouseDown={()=>dispatch(closeSection())} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.25}}><motion.div ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="dialog-title" className="dialog" style={{'--accent':section.color} as React.CSSProperties} onMouseDown={event=>event.stopPropagation()} initial={{opacity:0,y:24,scale:.9,filter:'blur(5px)'}} animate={{opacity:1,y:0,scale:1,filter:'blur(0px)'}} exit={{opacity:0,y:16,scale:.94,filter:'blur(3px)'}} transition={{type:'spring',damping:28,stiffness:270,mass:.7}}><header><span className="dialog-icon"><Icon/></span><div><small>{copy[language].portfolio}</small><h2 id="dialog-title">{section.title}</h2></div><button aria-label="Close dialog" onClick={()=>dispatch(closeSection())}><X/></button></header><div className="dialog-content">{section.content}</div></motion.div></motion.div>
}
