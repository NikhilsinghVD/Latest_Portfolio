import {describe,expect,it} from 'vitest'
import {answerResumeQuestion} from './chatbotEngine'
describe('answerResumeQuestion',()=>{it('answers verified Cursor AI questions',()=>{const result=answerResumeQuestion('Does he know Cursor AI?');expect(result.intent).toBe('ai');expect(result.answer).toContain('Cursor AI');expect(result.evidence).toContain('ai-skills')});it('calculates total experience',()=>expect(answerResumeQuestion('How many years of experience?').answer).toContain('August 2020'))})
