import {describe,expect,it} from 'vitest'
import {copy,languages} from './i18n'
describe('i18n',()=>{it('provides navigation copy for each language',()=>{expect(languages).toHaveLength(10);for(const {code} of languages)expect(copy[code].cards).toHaveLength(9)})})
