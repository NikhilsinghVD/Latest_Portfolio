import {describe,expect,it} from 'vitest'
import {composeResponse} from './responseComposer'
import type {KnowledgeChunk} from '../types'
const chunk:KnowledgeChunk={id:'x',category:'skills',title:'Skills',content:'Verified skills.',keywords:[],intents:['skills']}
describe('composeResponse',()=>{it('returns fallback for weak evidence',()=>expect(composeResponse('fallback',[],0)).toContain("don't have enough"));it('returns verified content',()=>expect(composeResponse('skills',[chunk],1)).toBe('Verified skills.'))})
