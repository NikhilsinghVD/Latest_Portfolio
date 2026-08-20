import { Mail } from 'lucide-react'
import type { PortfolioSection } from './types'
import { LocalizedOptionContent } from './LocalizedOptionContent'

export const contactOption:PortfolioSection={id:'contact',title:'Contact Me',teaser:'Let’s build something great',icon:Mail,color:'#704cff',content:<LocalizedOptionContent section="contact"/>}
