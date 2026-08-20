import {describe,expect,it} from 'vitest'
import {normalizeText} from './normalize'
describe('normalizeText',()=>{it('normalizes accents, punctuation, separators, and whitespace',()=>expect(normalizeText('  Héllo_World—React.js!  ')).toBe('hello world react.js'))})
