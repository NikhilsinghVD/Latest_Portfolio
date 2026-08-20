import {describe,expect,it} from 'vitest'
import {retrieveKnowledge} from './retriever'
describe('retrieveKnowledge',()=>{it('returns ranked resume evidence',()=>expect(retrieveKnowledge('Cursor AI','ai')[0].chunk.id).toBe('ai-skills'));it('returns no evidence for fallback',()=>expect(retrieveKnowledge('unknown','fallback')).toEqual([]))})
