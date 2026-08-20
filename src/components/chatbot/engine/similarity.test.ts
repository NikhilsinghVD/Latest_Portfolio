import {describe,expect,it} from 'vitest'
import {fuzzySimilarity,levenshtein,tokenOverlap} from './similarity'
describe('similarity',()=>{it('calculates edit distance',()=>expect(levenshtein('kitten','sitting')).toBe(3));it('returns normalized fuzzy similarity',()=>expect(fuzzySimilarity('react','react')).toBe(1));it('calculates query overlap',()=>expect(tokenOverlap(new Set(['react','ts']),new Set(['react']))).toBe(.5))})
