import {describe,expect,it} from 'vitest'
import {sections} from './index'
describe('portfolio options',()=>{it('exports all unique portfolio sections in navigation order',()=>{expect(sections).toHaveLength(9);expect(new Set(sections.map(section=>section.id)).size).toBe(9);expect(sections.map(section=>section.id)).toEqual(['about','experience','projects','education','resume','github','contact','stack','achievements'])});it.each(sections)('$id has display metadata',section=>{expect(section.title).toBeTruthy();expect(section.teaser).toBeTruthy();expect(section.color).toMatch(/^#/)})})
