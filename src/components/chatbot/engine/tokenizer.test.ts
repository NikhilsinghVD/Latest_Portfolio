import {describe,expect,it} from 'vitest'
import {expandedTokens,tokenize} from './tokenizer'
describe('tokenizer',()=>{it('removes stop words and stems terms',()=>expect(tokenize('Tell me about testing applications')).toEqual(['test','applic']));it('expands known synonyms',()=>expect([...expandedTokens('cv')]).toContain('resume'))})
