import {describe,expect,it} from 'vitest'
import {calculateTotalExperience} from './experienceCalculator'
describe('calculateTotalExperience',()=>{it('calculates from August 2020',()=>expect(calculateTotalExperience(new Date(2026,7,1))).toContain('6 years'))})
