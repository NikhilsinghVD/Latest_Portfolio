import { aboutOption } from './AboutOption'
import { achievementsOption } from './AchievementsOption'
import { contactOption } from './ContactOption'
import { educationOption } from './EducationOption'
import { experienceOption } from './ExperienceOption'
import { githubOption } from './GithubOption'
import { projectsOption } from './ProjectsOption'
import { resumeOption } from './ResumeOption'
import { techStackOption } from './TechStackOption'
import type { PortfolioSection } from './types'

export const sections:PortfolioSection[]=[aboutOption,experienceOption,projectsOption,educationOption,resumeOption,githubOption,contactOption,techStackOption,achievementsOption]
export type { PortfolioSection } from './types'
