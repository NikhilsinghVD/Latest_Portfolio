import type { ChatIntent, KnowledgeChunk } from '../types'

export function composeResponse(intent:ChatIntent,chunks:KnowledgeChunk[],confidence:number){
  if(!chunks.length||intent==='fallback'||confidence<.18)return "I don't have enough verified resume information to answer that confidently. Try asking about skills, employment, projects, leadership, education, availability, or contact details."
  if(chunks.length===1)return chunks[0].content
  const [primary,secondary]=chunks
  if(primary.category===secondary.category)return`${primary.content} ${secondary.content}`
  return`${primary.content} Related context: ${secondary.content}`
}
