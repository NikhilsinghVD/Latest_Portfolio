import type { ChatMessage } from './types'

type ChatApiResponse={answer:string;evidence:string[]}

export async function askPortfolioAgent(question:string,messages:ChatMessage[]):Promise<ChatApiResponse>{
  const response=await fetch('/api/chat',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({question,history:messages.slice(-6).map(({role,text})=>({role,text}))}),
  })
  const result=await response.json().catch(()=>({})) as Partial<ChatApiResponse>&{error?:string}
  if(!response.ok||!result.answer)throw new Error(result.error||'The portfolio assistant is unavailable.')
  return{answer:result.answer,evidence:result.evidence??[]}
}
