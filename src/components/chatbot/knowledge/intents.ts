import { followUps } from './questions'
import type { IntentDefinition } from '../types'

export const intentDefinitions:IntentDefinition[]=[
  {id:'greeting',keywords:['hello','hi','hey','greetings'],phrases:['good morning','good afternoon'],categories:['profile'],followUps:followUps.greeting},
  {id:'skills',keywords:['skill','expertise','technology','stack','tools'],phrases:['strongest skills','tech stack','good at'],categories:['skills'],followUps:followUps.skills},
  {id:'react',keywords:['react','nextjs','next.js','frontend'],phrases:['react skills','frontend tools'],categories:['skills','projects'],followUps:followUps.react},
  {id:'typescript',keywords:['typescript','typed','types','ts'],phrases:['typescript experience'],categories:['skills','projects'],followUps:followUps.typescript},
  {id:'experience',keywords:['experience','career','employment','worked','history'],phrases:['years of experience','work history','professional background'],categories:['experience'],followUps:followUps.experience},
  {id:'totalExperience',keywords:['total','overall','years','long'],phrases:['total experience','overall experience','how many years','years of experience','length of career'],categories:['profile','experience'],followUps:followUps.totalExperience},
  {id:'currentRole',keywords:['current','happiest','pearson'],phrases:['current role','happiest minds','present job'],categories:['experience'],followUps:followUps.currentRole},
  {id:'globalLogic',keywords:['globallogic','hitachi','verizon','telecom','nuclear'],phrases:['global logic','previous company','hitachi nuclear energy'],categories:['experience'],followUps:followUps.globalLogic},
  {id:'projects',keywords:['project','built','application','apps','pearson','vestige','portfolio','admin panel','e-store','churn'],phrases:['featured work','challenging project','worked on'],categories:['projects','experience'],followUps:followUps.projects},
  {id:'performance',keywords:['performance','fast','speed','lighthouse','optimize'],phrases:['page load','measurable impact','improve performance'],categories:['experience','projects'],followUps:followUps.performance},
  {id:'testing',keywords:['test','testing','jest','cypress','enzyme','coverage'],phrases:['code quality','test coverage'],categories:['skills','experience'],followUps:followUps.testing},
  {id:'accessibility',keywords:['accessibility','accessible','wcag','a11y','semantic'],phrases:['screen reader','keyboard support'],categories:['skills','experience'],followUps:followUps.accessibility},
  {id:'leadership',keywords:['lead','leader','leadership','mentor','team','management'],phrases:['module lead','led teams'],categories:['profile','experience'],followUps:followUps.leadership},
  {id:'availability',keywords:['available','availability','hire','opportunity','notice'],phrases:['open to work','start date'],categories:['availability'],followUps:followUps.availability},
  {id:'location',keywords:['location','based','where','relocate','remote','pune'],phrases:['work remotely'],categories:['profile','availability'],followUps:followUps.location},
  {id:'contact',keywords:['contact','email','linkedin','reach','phone'],phrases:['get in touch'],categories:['contact'],followUps:followUps.contact},
  {id:'education',keywords:['education','degree','college','university','study'],phrases:['academic background'],categories:['education'],followUps:followUps.education},
  {id:'languages',keywords:['language','languages','english','hindi','marathi','japanese'],phrases:['languages spoken','speak japanese'],categories:['profile'],followUps:followUps.languages},
  {id:'resume',keywords:['resume','cv','download'],phrases:['download resume'],categories:['contact'],followUps:followUps.resume},
  {id:'ai',keywords:['ai','openai','llm','chatbot','prompt'],phrases:['artificial intelligence','prompt engineering'],categories:['skills','projects'],followUps:followUps.ai},
]
