import { intentDefinitions } from '../knowledge/intents'
import type { ChatIntent } from '../types'
import { normalizeText } from './normalize'
import { expandedTokens, tokenize } from './tokenizer'
import { fuzzySimilarity } from './similarity'

export function classifyIntent(question:string,previousIntent:ChatIntent='fallback'){
  const normalized=normalizeText(question);const query=expandedTokens(question);let bestIntent:ChatIntent='fallback';let bestScore=0
  if(/\b(how many years|total experience|overall experience|length of career)\b/.test(normalized))return{intent:'totalExperience' as const,score:6,confidence:1}
  for(const definition of intentDefinitions){let score=0
    for(const phrase of definition.phrases)if(normalized.includes(normalizeText(phrase)))score+=5
    for(const keyword of definition.keywords){const keywordTokens=tokenize(keyword);if(keywordTokens.some(token=>query.has(token)))score+=2;else if(keywordTokens.some(token=>[...query].some(queryToken=>queryToken.length>3&&fuzzySimilarity(queryToken,token)>=.78)))score+=.75}
    if(definition.id===previousIntent&&/^(and|also|what about|how about|more)/.test(normalized))score+=3
    if(score>bestScore){bestScore=score;bestIntent=definition.id}
  }
  return{intent:bestIntent,score:bestScore,confidence:Math.min(1,bestScore/6)}
}
