import { Bot } from 'lucide-react'
import type { ChatMessage } from './types'

export function ChatMessageBubble({message}:{message:ChatMessage}){
  return <div className={`chat-message ${message.role}`}>
    {message.role==='assistant'&&<span className="message-avatar"><Bot/></span>}
    <p>{message.text}</p>
  </div>
}
