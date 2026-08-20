import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import type { SectionId } from '../../features/portfolio/portfolioSlice'

export type PortfolioSection={id:SectionId;title:string;teaser:string;icon:LucideIcon;color:string;content:ReactNode}
