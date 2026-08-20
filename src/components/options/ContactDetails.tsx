import { Check, Clipboard, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useAppSelector } from '../../app/hooks'
import { localizedContent } from '../../localization/content'

type CopyTarget='email'|'phone'|null

export function ContactDetails(){
  const [copied,setCopied]=useState<CopyTarget>(null);const resetTimer=useRef<number|null>(null)
  const language=useAppSelector(state=>state.portfolio.language);const text=localizedContent[language]
  useEffect(()=>()=>{if(resetTimer.current)window.clearTimeout(resetTimer.current)},[])
  const copy=async(value:string,target:CopyTarget)=>{await navigator.clipboard.writeText(value);setCopied(target);if(resetTimer.current)window.clearTimeout(resetTimer.current);resetTimer.current=window.setTimeout(()=>setCopied(null),1800)}
  return <div className="contact-list">
    <div className="contact-item"><a href="mailto:nikhilsinghdhandoriya@gmail.com"><Mail/>nikhilsinghdhandoriya@gmail.com</a><button onClick={()=>copy('nikhilsinghdhandoriya@gmail.com','email')} aria-label={text.download} title={text.download}>{copied==='email'?<Check/>:<Clipboard/>}</button></div>
    <div className="contact-item"><a href="tel:+917020156227"><Phone/>7020156227</a><button onClick={()=>copy('7020156227','phone')} aria-label={text.download} title={text.download}>{copied==='phone'?<Check/>:<Clipboard/>}</button></div>
    <div><MapPin/>{text.location}</div>
    <a href="https://www.linkedin.com/in/nikhilsingh-dhandoriya-67a5971ab/" target="_blank" rel="noreferrer"><ExternalLink/>{text.linkedin}</a>
  </div>
}
