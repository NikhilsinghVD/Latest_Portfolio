import { Download, ExternalLink, Github, GraduationCap } from 'lucide-react'
import { useAppSelector } from '../../app/hooks'
import { localizedContent } from '../../localization/content'
import { ContactDetails } from './ContactDetails'
import type { SectionId } from '../../features/portfolio/portfolioSlice'

const projectNames=['Portfolio Website','Admin Panel','E-Store','Telecom Churn Analysis']
const skillNames=['React.js','Next.js','Solid.js','TypeScript','JavaScript','Node.js','Redux Toolkit','Redux Thunk','Tailwind CSS','Material UI','Sass','Web Components','GraphQL','Apollo Client','Jest · Unit Testing','React Testing Library · Unit & Integration Testing','Enzyme · Unit Testing','Cypress · Component & E2E Testing','D3.js','Chart.js','Power BI','Elastic RUM','Strapi','Cursor AI','GitHub Copilot','Prompt Engineering','LangChain.js','LangGraph.js','Docker','Azure','Git']
const roleDates=[['2025-09',null],['2022-05','2025-08'],['2020-08','2022-05']]
const roleNames=['Module Lead · Happiest Minds Technologies','Software Engineer · GlobalLogic','React Developer · Newgen Technomate']
const present:Record<string,string>={en:'Present',fr:'Présent',de:'Heute',ja:'現在',ru:'Настоящее время','pt-BR':'Atual',es:'Actualidad',hi:'वर्तमान',it:'Presente',ko:'현재'}
const metrics=['40%','90%+','35%','30%']

export function LocalizedOptionContent({section}:{section:SectionId}){
  const language=useAppSelector(state=>state.portfolio.language);const text=localizedContent[language]
  if(section==='about')return <p>{text.about}</p>
  if(section==='experience')return <div className="timeline">{roleNames.map((role,index)=><article key={role}><span>{roleDates[index][0]} — {roleDates[index][1]??present[language]}</span><h3>{role}</h3><p>{text.experience[index]}</p><div className="role-projects"><h4>Projects</h4>{text.experienceProjects[index].map(project=><div className="role-project" key={project.name}><strong>{project.name}</strong><p>{project.description}</p></div>)}</div></article>)}</div>
  if(section==='projects')return <div className="project-grid">{projectNames.map((name,index)=><article className="project" key={name}><h3>{name}</h3><p>{text.projects[index]}</p><a href="https://github.com/NikhilsinghVD" target="_blank" rel="noreferrer">{text.visit} <ExternalLink size={15}/></a></article>)}</div>
  if(section==='education')return <><div className="feature"><GraduationCap/><div><h3>{text.education}</h3><p>Rashtrasant Tukadoji Maharaj Nagpur University</p></div></div><div className="skill-cloud">{text.levels.map(level=><span key={level}>{level}</span>)}</div></>
  if(section==='resume')return <div className="download-panel"><p>{text.resume}</p><a className="primary-button" href="/Nikhilsingh_Dhandoriya_Resume.pdf" download><Download size={18}/>{text.download}</a></div>
  if(section==='github')return <div className="download-panel"><p>{text.github}</p><a className="primary-button" href="https://github.com/NikhilsinghVD" target="_blank" rel="noreferrer"><Github size={18}/>{text.visit}</a></div>
  if(section==='contact')return <ContactDetails/>
  if(section==='stack')return <div className="skill-cloud">{skillNames.map(skill=><span key={skill}>{skill}</span>)}</div>
  return <div className="metrics">{metrics.map((metric,index)=><article key={metric}><strong>{metric}</strong><span>{text.achievements[index]}</span></article>)}</div>
}
