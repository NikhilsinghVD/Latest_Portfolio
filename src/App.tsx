import { AnimatePresence, motion } from 'framer-motion'
import { Check, Code2, Languages as LanguagesIcon, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from './app/hooks'
import { OptionCard } from './components/OptionCard'
import { PortfolioDialog } from './components/PortfolioDialog'
import { RecruiterChatbot } from './components/chatbot'
import { sections, type PortfolioSection } from './components/options'
import { openSection, setLanguage, setTheme, type LanguageCode } from './features/portfolio/portfolioSlice'
import { copy, languages } from './i18n'
import { localizedContent } from './localization/content'

export default function App(){
  const dispatch=useAppDispatch()
  const activeId=useAppSelector(state=>state.portfolio.activeSection)
  const cardOrder=useAppSelector(state=>state.portfolio.cardOrder)
  const theme=useAppSelector(state=>state.portfolio.theme)
  const language=useAppSelector(state=>state.portfolio.language)
  const [settingsOpen,setSettingsOpen]=useState(false)
  const settingsRef=useRef<HTMLDivElement>(null)
  const t=copy[language]
  const details=localizedContent[language]
  const active=sections.find(section=>section.id===activeId)
  const activeForDialog=active?{...active,title:t.cards[sections.findIndex(section=>section.id===active.id)]}:undefined
  const orderedSections=cardOrder.map(id=>sections.find(section=>section.id===id)).filter((section):section is PortfolioSection=>Boolean(section))
  const canDrag=typeof window!=='undefined'&&window.matchMedia('(min-width: 1101px)').matches

  useEffect(()=>{document.documentElement.lang=language;localStorage.setItem('portfolio-language',language);localStorage.setItem('portfolio-theme',theme)},[language,theme])
  useEffect(()=>{const close=(event:MouseEvent)=>{if(!settingsRef.current?.contains(event.target as Node))setSettingsOpen(false)};document.addEventListener('mousedown',close);return()=>document.removeEventListener('mousedown',close)},[])

  return <main className={`portfolio-shell ${theme}-theme`}>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <div className="technology-background" aria-hidden="true">
      <div className="glow-field">{Array.from({length:18},(_,index)=><i key={index}/>)}</div>
      <div className="tech-sphere"><span className="tech-ring ring-one"/><span className="tech-ring ring-two"/><span className="tech-ring ring-three"/><span className="tech-ring ring-four"/><span className="tech-core"><Code2/></span><i className="data-node node-one"/><i className="data-node node-two"/><i className="data-node node-three"/><i className="data-node node-four"/></div>
    </div>
    <div className="settings" ref={settingsRef}>
      <motion.button className="settings-trigger" aria-label={t.settings} aria-expanded={settingsOpen} onClick={()=>setSettingsOpen(open=>!open)} whileHover={{scale:1.07}} whileTap={{scale:.94}}><Menu/></motion.button>
      <AnimatePresence>{settingsOpen&&<motion.div className="settings-menu" initial={{opacity:0,y:-8,scale:.95}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-6,scale:.96}}>
        <header><span>{t.settings}</span><button aria-label="Close settings" onClick={()=>setSettingsOpen(false)}><X/></button></header>
        <section><label>{t.theme}</label><div className="theme-options"><button className={theme==='dark'?'selected':''} onClick={()=>dispatch(setTheme('dark'))}><Moon/>{t.dark}{theme==='dark'&&<Check/>}</button><button className={theme==='light'?'selected':''} onClick={()=>dispatch(setTheme('light'))}><Sun/>{t.light}{theme==='light'&&<Check/>}</button></div></section>
        <section><label htmlFor="portfolio-language"><LanguagesIcon/>{t.language}</label><select id="portfolio-language" value={language} onChange={event=>dispatch(setLanguage(event.target.value as LanguageCode))}>{languages.map(item=><option key={item.code} value={item.code}>{item.label}</option>)}</select></section>
      </motion.div>}</AnimatePresence>
    </div>
    <section className="orbit" aria-label="Portfolio navigation">
      <div className="orbit-line" aria-hidden="true"/>
      {orderedSections.map((section,index)=>{const sourceIndex=sections.findIndex(item=>item.id===section.id);return <OptionCard key={`${section.id}-${index}`} section={section} index={index} canDrag={canDrag} displayTitle={t.cards[sourceIndex]} displayTeaser={details.teasers[sourceIndex]}/>}) }
      <motion.article className="hero-card" style={{x:'-50%',y:'-50%'}} initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{delay:.2}}>
        <div className="mini-nav"><Code2/><span>{t.portfolio}</span><span className="available"><i/>{t.available}</span></div>
        <div className="hero-content"><p className="eyebrow">{t.hello}</p><h1>Nikhilsingh<br/><span>Dhandoriya</span></h1><h2>{t.role}</h2><p>{t.intro}</p><div className="hero-actions"><button className="primary-button" onClick={()=>dispatch(openSection('experience'))}>{t.explore}</button></div></div>
        <div className="avatar"><img src="/api/profile-image" alt="Temporary profile portrait" draggable={false} onContextMenu={event=>event.preventDefault()}/></div>
        <div className="hero-tech"><span>React</span><span>TS</span><span>Next.js</span><span>Redux</span></div>
      </motion.article>
    </section>
    <p className="mobile-hint">{t.hint}</p>
    <RecruiterChatbot/>
    <AnimatePresence>{activeForDialog&&<PortfolioDialog key={activeForDialog.id} section={activeForDialog}/>}</AnimatePresence>
  </main>
}
