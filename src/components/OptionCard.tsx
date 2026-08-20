import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { useAppDispatch } from '../app/hooks'
import { openSection, swapCards, type SectionId } from '../features/portfolio/portfolioSlice'
import type { PortfolioSection } from './options'

type Props={section:PortfolioSection;index:number;canDrag:boolean;displayTitle:string;displayTeaser:string}
export function OptionCard({section,index,canDrag,displayTitle,displayTeaser}:Props){
  const dispatch=useAppDispatch();const Icon=section.icon;const wasDragged=useRef(false);const [isOpening,setIsOpening]=useState(false)
  return <motion.button className={`info-card card-${index}`} data-card-id={section.id} style={{'--accent':section.color,x:'-50%',y:'-50%'} as React.CSSProperties} onClick={()=>{if(!wasDragged.current&&!isOpening)setIsOpening(true)}} drag={canDrag&&!isOpening} dragSnapToOrigin dragElastic={.12} onDragStart={()=>{wasDragged.current=true}} onDragEnd={(_,info)=>{const target=Array.from(document.querySelectorAll<HTMLElement>('[data-card-id]')).find(card=>{if(card.dataset.cardId===section.id)return false;const rect=card.getBoundingClientRect();return info.point.x>=rect.left&&info.point.x<=rect.right&&info.point.y>=rect.top&&info.point.y<=rect.bottom});if(target?.dataset.cardId)dispatch(swapCards({source:section.id,target:target.dataset.cardId as SectionId}));window.setTimeout(()=>{wasDragged.current=false},0)}} initial={{opacity:.45,scale:.88}} animate={{opacity:isOpening ? .68 : 1,scale:isOpening ? 1.075 : 1,filter:isOpening?'brightness(1.35) saturate(1.25)':'brightness(1) saturate(1)'}} onAnimationComplete={()=>{if(isOpening){dispatch(openSection(section.id));setIsOpening(false)}}} transition={{duration:.3,ease:[.22,1,.36,1]}} whileHover={{scale:isOpening ? 1.075 : 1.035,filter:'brightness(1.12) saturate(1.15)',boxShadow:'0 20px 42px rgba(42,55,170,.34)'}} whileTap={{scale:.98}} whileDrag={{scale:1.07,zIndex:20,cursor:'grabbing',boxShadow:'0 26px 55px rgba(74,83,255,.5)'}}><span className="icon-orb"><Icon/></span><span><strong>{displayTitle}</strong><small>{displayTeaser}</small></span></motion.button>
}
