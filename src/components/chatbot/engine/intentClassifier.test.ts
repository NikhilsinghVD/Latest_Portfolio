import {describe,expect,it} from 'vitest'
import {classifyIntent} from './intentClassifier'
describe('classifyIntent',()=>{it('recognizes skills and employer questions',()=>{expect(classifyIntent('What are his strongest skills?').intent).toBe('skills');expect(classifyIntent('What did he do at GlobalLogic?').intent).toBe('globalLogic')});it('uses previous intent for follow-ups',()=>expect(classifyIntent('and more','projects').intent).toBe('projects'))})
