import { followUps } from '../knowledge/questions'
import type { EngineContext, EngineResponse } from '../types'
import { classifyIntent } from './intentClassifier'
import { retrieveKnowledge } from './retriever'
import { composeResponse } from './responseComposer'
import { calculateTotalExperience } from './experienceCalculator'

export function answerResumeQuestion(question:string,context:EngineContext={}):EngineResponse{
  const classification=classifyIntent(question,context.previousIntent)
  const results=retrieveKnowledge(question,classification.intent,context.previousChunkIds)
  const retrievalConfidence=results[0]?Math.min(1,results[0].score/7):0
  const confidence=Math.max(classification.confidence*.65+retrievalConfidence*.35,classification.intent==='fallback'?0:.2)
  const answer=classification.intent==='totalExperience'?calculateTotalExperience():composeResponse(classification.intent,results.map(result=>result.chunk),confidence)
  return{intent:classification.intent,confidence,answer,followUps:followUps[classification.intent],evidence:results.map(result=>result.chunk.id)}
}
