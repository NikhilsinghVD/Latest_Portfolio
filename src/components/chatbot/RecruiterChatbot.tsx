import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Send, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ChatMessageBubble } from './ChatMessageBubble'
import { askPortfolioAgent } from './api'
import { answerResumeQuestion } from './engine'
import { allQuestions, fallbackQuestions, initialSuggestions } from './knowledge/questions'
import type { ChatIntent, ChatMessage } from './types'
import { useAppSelector } from '../../app/hooks'
import { localizedChatAnswer, localizedContent } from '../../localization/content'
import { copy } from '../../i18n'

export function RecruiterChatbot(){
  const language=useAppSelector(state=>state.portfolio.language);const locale=localizedContent[language];const ui=locale.chat
  const [open,setOpen]=useState(false)
  const [input,setInput]=useState('')
  const [suggestions,setSuggestions]=useState(initialSuggestions)
  const [askedSuggestions,setAskedSuggestions]=useState<string[]>([])
  const [scrollDirection,setScrollDirection]=useState(1)
  const [isTyping,setIsTyping]=useState(false)
  const [lastIntent,setLastIntent]=useState<ChatIntent>('fallback')
  const [lastEvidence,setLastEvidence]=useState<string[]>([])
  const [messages,setMessages]=useState<ChatMessage[]>([{id:1,role:'assistant',text:"Hi! I’m Nikhilsingh’s portfolio assistant. I can answer verified questions about his skills, experience, projects, and availability."}])
  const messageEndRef=useRef<HTMLDivElement>(null)
  const lastWheelTime=useRef(0)

  useEffect(()=>{messageEndRef.current?.scrollIntoView({behavior:'smooth'})},[messages,isTyping])
  useEffect(()=>{setMessages([{id:Date.now(),role:'assistant',text:ui.welcome}]);setSuggestions(initialSuggestions);setAskedSuggestions([]);setLastIntent('fallback');setLastEvidence([]);setIsTyping(false);setInput('')},[language,ui.welcome])

  const questionLabel=(question:string)=>{if(language==='en')return question;const intent=answerResumeQuestion(question).intent;const cardIndex=['skills','react','typescript','testing','accessibility','ai'].includes(intent)?7:['experience','totalExperience','currentRole','globalLogic'].includes(intent)?1:intent==='projects'?2:['education','languages'].includes(intent)?3:intent==='resume'?4:['contact','location','availability'].includes(intent)?6:['performance','leadership'].includes(intent)?8:0;return `${copy[language].cards[cardIndex]}?`}

  const send=async(text:string)=>{
    const question=text.trim();if(!question||isTyping)return
    const now=Date.now();const localResponse=answerResumeQuestion(question,{previousIntent:lastIntent,previousChunkIds:lastEvidence});const history=messages
    setMessages(current=>[...current,{id:now,role:'user',text:question}])
    setSuggestions(localResponse.followUps.filter(item=>!askedSuggestions.includes(item)).slice(0,3))
    setInput('');setIsTyping(true)
    try{
      const result=await askPortfolioAgent(question,history)
      setMessages(current=>[...current,{id:now+1,role:'assistant',text:result.answer}])
      setLastEvidence(localResponse.evidence)
    }catch{
      setMessages(current=>[...current,{id:now+1,role:'assistant',text:localizedChatAnswer(language,localResponse.intent,localResponse.answer)}])
      setLastEvidence(localResponse.evidence)
    }finally{
      setLastIntent(localResponse.intent);setIsTyping(false)
    }
  }
  const submit=(event:FormEvent)=>{event.preventDefault();void send(input)}
  const selectSuggestion=(question:string)=>{
    if(isTyping)return
    const asked=[...askedSuggestions,question];const response=answerResumeQuestion(question,{previousIntent:lastIntent,previousChunkIds:lastEvidence})
    setAskedSuggestions(asked);void send(question)
    const candidates=[...response.followUps,...suggestions.filter(item=>item!==question),...fallbackQuestions]
    setSuggestions([...new Set(candidates)].filter(item=>!asked.includes(item)).slice(0,3))
  }
  const cycleSuggestions=(direction:number)=>{
    const now=Date.now();if(now-lastWheelTime.current<350||isTyping)return
    lastWheelTime.current=now;setScrollDirection(direction)
    setSuggestions(current=>{
      const available=allQuestions.filter(question=>!askedSuggestions.includes(question));const anchor=direction>0?current[current.length-1]:current[0];const anchorIndex=Math.max(0,available.indexOf(anchor));let next=anchor
      for(let step=1;step<=available.length;step++){const offset=direction>0?step:-step;const candidate=available[(anchorIndex+offset+available.length)%available.length];if(!current.includes(candidate)){next=candidate;break}}
      return direction>0?[...current.slice(1),next]:[next,...current.slice(0,-1)]
    })
  }

  return <>
    <AnimatePresence>{open&&<motion.aside className="chatbot-panel" aria-label="Recruiter chatbot" initial={{opacity:0,y:28,scale:.92}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:22,scale:.94}} transition={{type:'spring',stiffness:280,damping:24}}>
      <header className="chatbot-header"><span className="chatbot-brand-icon"><Bot/></span><div><strong>{ui.title}</strong><span><i/>{ui.status}</span></div><button aria-label={copy[language].settings} onClick={()=>setOpen(false)}><X/></button></header>
      <div className="chatbot-intro"><Sparkles/><span>{ui.intro}</span></div>
      <div className="chatbot-messages" aria-live="polite">{messages.map(message=><ChatMessageBubble key={message.id} message={message}/>)}{isTyping&&<div className="chat-message assistant"><span className="message-avatar"><Bot/></span><span className="typing-indicator" aria-label="Assistant is typing"><i/><i/><i/></span></div>}<div ref={messageEndRef}/></div>
      <div className="chat-suggestions" onWheel={event=>cycleSuggestions(event.deltaY>=0?1:-1)}><motion.div className="suggestion-track" layout><AnimatePresence mode="popLayout" initial={false}>{suggestions.map(suggestion=><motion.button layout key={suggestion} disabled={isTyping} onClick={()=>selectSuggestion(suggestion)} initial={{opacity:0,x:scrollDirection>0?55:-55}} animate={{opacity:1,x:0}} exit={{opacity:0,x:scrollDirection>0?-55:55}} transition={{duration:.25,ease:'easeOut',layout:{type:'spring',stiffness:310,damping:28}}} whileHover={{filter:'brightness(1.18)'}}>{questionLabel(suggestion)}</motion.button>)}</AnimatePresence></motion.div></div>
      <form className="chatbot-input" onSubmit={submit}><input value={input} disabled={isTyping} onChange={event=>setInput(event.target.value)} placeholder={isTyping?ui.typing:ui.placeholder} aria-label={ui.placeholder}/><button type="submit" aria-label={ui.placeholder} disabled={!input.trim()||isTyping}><Send/></button></form>
      <small className="chatbot-note">{ui.note}</small>
    </motion.aside>}</AnimatePresence>
    <motion.button className="chatbot-launcher" aria-label={open?'Close recruiter chatbot':'Open recruiter chatbot'} aria-expanded={open} onClick={()=>setOpen(value=>!value)} animate={{y:[0,-6,0],boxShadow:['0 12px 32px rgba(82,72,255,.35)','0 16px 42px rgba(35,218,235,.55)','0 12px 32px rgba(82,72,255,.35)']}} transition={{duration:2.4,repeat:Infinity,ease:'easeInOut'}} whileHover={{scale:1.1,rotate:-5}} whileTap={{scale:.94}}><AnimatePresence mode="wait" initial={false}>{open?<motion.span key="close" initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}}><X/></motion.span>:<motion.span key="bot" initial={{scale:.7,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:.7,opacity:0}}><Bot/></motion.span>}</AnimatePresence><span className="chatbot-pulse" aria-hidden="true"/></motion.button>
  </>
}
