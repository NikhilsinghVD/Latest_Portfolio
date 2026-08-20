import { resumeKnowledge } from '../knowledge/resumeKnowledge'
import type { ChatIntent } from '../types'
import { expandedTokens } from './tokenizer'
import { tokenOverlap } from './similarity'

export function retrieveKnowledge(question:string,intent:ChatIntent,previousChunkIds:string[]=[]){
  const query=expandedTokens(question)
  const intentKnowledge=resumeKnowledge.filter(chunk=>chunk.intents.includes(intent))
  if(intent==='fallback'||!intentKnowledge.length)return[]

  return intentKnowledge
    .map(chunk=>{
      const document=expandedTokens(`${chunk.title} ${chunk.content} ${chunk.keywords.join(' ')}`)
      let score=4+tokenOverlap(query,document)*5
      if(previousChunkIds.includes(chunk.id))score+=.4
      score+=(chunk.priority??1)*.15
      return{chunk,score}
    })
    .sort((a,b)=>b.score-a.score)
    .slice(0,2)
}
