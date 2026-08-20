import { UserRound } from 'lucide-react'
import type { PortfolioSection } from './types'
import { LocalizedOptionContent } from './LocalizedOptionContent'
export const aboutOption:PortfolioSection={id:'about',title:'About Me',teaser:'My background and journey',icon:UserRound,color:'#4277ff',content:<LocalizedOptionContent section="about"/>}
