export const portfolioKnowledge = [
  ['profile', 'Nikhilsingh Dhandoriya is a Module Lead and Senior Frontend Engineer based in Pune, Maharashtra, India, with 6+ years of continuous professional experience since August 2020.'],
  ['skills', 'Core skills: React.js, Next.js, Solid.js, Node.js, TypeScript, JavaScript ES6+, Redux Toolkit, Redux Thunk, Tailwind CSS, Material UI, Sass, Web Components, GraphQL, Apollo Client, Strapi, JWT, OAuth2, RBAC, Docker, and Azure.'],
  ['testing', 'Testing and quality experience includes Jest, React Testing Library, and Enzyme for unit and integration testing; Cypress for component and end-to-end testing; Lighthouse accessibility checks; WCAG practices; and projects with 90%+ automated test coverage.'],
  ['ai', 'AI-assisted engineering experience includes Cursor AI and GitHub Copilot for faster coding, debugging, code quality, and productivity; prompt engineering and React chatbot interfaces; and foundational coding-agent workflows with LangChain.js and LangGraph.js.'],
  ['happiest pearson', 'Since September 2025, he has been a Module Lead at Happiest Minds Technologies. On Pearson, he develops reusable React and TypeScript microfrontend modules for an education platform, accelerating feature delivery across teams. He uses Cursor AI to improve development efficiency, coding, and debugging.'],
  ['globallogic hitachi', 'At GlobalLogic from May 2022 to August 2025, he worked on Hitachi Nuclear Energy website modernization and AI chatbot integration from October 2023 to June 2025. He built React, TypeScript, and Next.js microfrontends, reduced CMS effort by 40% with Strapi, improved delivery speed by 30%, enhanced reliability by 35%, maintained 90%+ test coverage, and used GitHub Copilot to accelerate development and improve code quality.'],
  ['globallogic verizon', 'On Verizon from May 2022 to September 2023, he modernized telecom portal modules, increased engagement by 25%, reduced initial page load by 40%, improved API efficiency by 35%, and cut incident response time by 50% using proactive Kibana monitoring.'],
  ['newgen vestige', 'At Newgen Technomate from August 2020 to May 2022, including a six-month internship, he modernized Vestige Health & Wellness B2B e-commerce. The work improved maintainability by 40%, mobile engagement by 28%, developer velocity by 35%, and reduced style duplication by 40%.'],
  ['projects', 'Personal projects: an animated SEO-optimized React portfolio with recruiter chatbot; a role-based Firebase admin panel with Firestore and Chart.js; a Redux Toolkit e-store with Firebase authentication and lazy loading; and telecom churn analysis using XGBoost and Random Forest.'],
  ['education languages', 'He holds a Bachelor of Engineering from Rashtrasant Tukadoji Maharaj Nagpur University. He is fluent in Hindi, proficient in English and Marathi, and has basic Japanese.'],
  ['contact', 'Contact: nikhilsinghdhandoriya@gmail.com. GitHub: github.com/NikhilsinghVD. LinkedIn is available in the portfolio Contact section. Current availability, notice period, compensation, remote work, and relocation must be confirmed directly with him.'],
]

const ignoredWords = new Set(['a','an','and','are','can','could','do','does','he','his','how','i','in','is','it','know','knows','me','of','on','please','tell','the','to','what','whether','with'])
const aliases = new Map([
  ['cursorai','cursor'],['copilot','github'],['job','experience'],['role','experience'],
  ['work','experience'],['tech','skills'],['technology','skills'],['technologies','skills'],
])
const tokenize = value => (value.toLowerCase().match(/[a-z0-9+#.]+/g) ?? [])
  .map(token => aliases.get(token) ?? token)
  .filter(token => !ignoredWords.has(token))

export function retrievePortfolioContext(question, limit = 5) {
  const query = new Set(tokenize(question))
  return portfolioKnowledge
    .map(([topic, content]) => {
      const topicScore=tokenize(topic).reduce((score,token)=>score+(query.has(token)?3:0),0)
      const contentScore=tokenize(content).reduce((score,token)=>score+(query.has(token)?1:0),0)
      return {topic,content,score:topicScore+contentScore}
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
