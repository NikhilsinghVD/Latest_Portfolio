import { Download } from 'lucide-react'
import type { PortfolioSection } from './types'
import { LocalizedOptionContent } from './LocalizedOptionContent'
export const resumeOption:PortfolioSection={id:'resume',title:'Download Resume',teaser:'Get my resume in PDF format',icon:Download,color:'#e54d9c',content:<LocalizedOptionContent section="resume"/>}
