import type { ChatIntent } from '../types'

export const initialSuggestions=['What are your strongest skills?','Tell me about your experience','Which projects have you built?']
export const fallbackQuestions=['Are you available for work?','Where are you based?','How can I contact you?','Can I download your resume?','What are your career goals?']
export const followUps:Record<ChatIntent,string[]>={
  greeting:initialSuggestions,skills:['How experienced are you with TypeScript?','Which frontend tools do you use?','What is your testing experience?'],
  react:['Which project best shows your React skills?','How do you improve frontend performance?','Do you work with design systems?'],typescript:['Which state management tools do you use?','Which frontend tools do you use?','How do you ensure code quality?'],
  experience:['What is your total experience?','What is your current role?','What did you do at GlobalLogic?'],totalExperience:['What is your current role?','Which companies have you worked for?','Which industries have you worked in?'],currentRole:['What do you do at Happiest Minds?','Have you led development teams?','What measurable impact did you make?'],
  globalLogic:['How did you improve performance?','What is your testing experience?','How do you ensure accessibility?'],projects:['What was your most challenging project?','Which project best shows your React skills?','Do you have live project links?'],
  performance:['What measurable impact did you make?','How do you approach complex problems?','What is your testing experience?'],testing:['How do you ensure code quality?','How do you ensure accessibility?','Which testing tools do you use?'],
  accessibility:['What is your testing experience?','Do you work with design systems?','How do you ensure code quality?'],leadership:['What is your current role?','How do you approach complex problems?','Which industries have you worked in?'],
  availability:['How can I contact you?','Where are you based?','Can I download your resume?'],location:['Are you available for work?','How can I contact you?','Do you work remotely?'],
  contact:['Are you available for work?','Can I download your resume?','Where are you based?'],education:['Tell me about your experience','What are your strongest skills?','Can I download your resume?'],
  languages:['Where are you based?','Tell me about your experience','What are your strongest skills?'],
  resume:['How can I contact you?','What are your strongest skills?','Tell me about your experience'],ai:['Which projects have you built?','Which frontend tools do you use?','How do you approach complex problems?'],fallback:fallbackQuestions,
}
export const allQuestions=[...new Set([...initialSuggestions,...Object.values(followUps).flat(),...fallbackQuestions])]
