import { synonymMap } from '../knowledge/synonyms'
import { normalizeText } from './normalize'

const stopWords=new Set(['a','an','the','is','are','was','were','be','been','being','to','of','in','on','at','for','and','or','but','with','about','me','you','your','his','he','does','do','did','can','could','would','tell','please'])
const stem=(word:string)=>word.length>5?word.replace(/(ments|ment|ations|ation|ingly|edly|ing|ers|ies|ed|es|s)$/,''):word

export function tokenize(value:string){return normalizeText(value).split(' ').filter(token=>token&&!stopWords.has(token)).map(stem)}
export function expandedTokens(value:string){const normalized=normalizeText(value);const base=tokenize(normalized);const expanded=new Set(base);for(const token of normalized.split(' ')){for(const synonym of synonymMap.get(token)??[])for(const item of tokenize(synonym))expanded.add(item)}return expanded}
