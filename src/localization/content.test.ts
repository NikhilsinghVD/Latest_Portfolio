import {describe,expect,it} from 'vitest'
import {localizedChatAnswer,localizedContent} from './content'
describe('localized content',()=>{it('contains content for every language',()=>expect(Object.keys(localizedContent)).toHaveLength(10));it('keeps Portfolio Website out of Happiest Minds experience',()=>expect(localizedContent.en.experienceProjects[0].map(item=>item.name)).toEqual(['Pearson']));it('returns localized intent answers',()=>expect(localizedChatAnswer('fr','projects','English')).not.toBe('English'))})
