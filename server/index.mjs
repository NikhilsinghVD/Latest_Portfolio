import 'dotenv/config'
import express from 'express'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { randomUUID } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chatGraph } from './chatGraph.mjs'

const app = express()
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const privateAssets = path.join(root, 'server', 'private')
const cookieSecret = process.env.DOWNLOAD_COOKIE_SECRET || randomUUID()
if (!process.env.DOWNLOAD_COOKIE_SECRET) console.warn('DOWNLOAD_COOKIE_SECRET is not set; download cookies will reset when the server restarts.')
app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(helmet({
  contentSecurityPolicy: { directives: {
    defaultSrc:["'self'"],scriptSrc:["'self'"],styleSrc:["'self'","'unsafe-inline'",'https://fonts.googleapis.com'],fontSrc:["'self'",'https://fonts.gstatic.com'],imgSrc:["'self'",'data:','blob:'],connectSrc:["'self'"],frameAncestors:["'none'"],baseUri:["'self'"],formAction:["'self'"],objectSrc:["'none'"],
  }},
  crossOriginResourcePolicy:{policy:'same-origin'},
  referrerPolicy:{policy:'strict-origin-when-cross-origin'},
}))
app.use(cookieParser(cookieSecret))
app.use(express.json({ limit: '32kb' }))

const apiLimiter=rateLimit({windowMs:60_000,limit:30,standardHeaders:'draft-8',legacyHeaders:false,message:{error:'Too many requests. Please try again shortly.'}})
const chatLimiter=rateLimit({windowMs:60_000,limit:10,standardHeaders:'draft-8',legacyHeaders:false,message:{error:'Too many chatbot requests. Please wait a minute.'}})
app.use('/api',apiLimiter)

app.get('/api/health', (_request, response) => response.json({ status: 'ok' }))

app.get('/api/profile-image',(request,response)=>{
  const fetchSite=request.get('sec-fetch-site')
  if(fetchSite&&fetchSite!=='same-origin'&&fetchSite!=='same-site')return response.sendStatus(403)
  response.set({'Cache-Control':'private, no-store, max-age=0','Content-Type':'image/png','Content-Disposition':'inline','X-Content-Type-Options':'nosniff'})
  return response.sendFile(path.join(privateAssets,'profile-placeholder.png'))
})

app.get('/api/resume',(request,response)=>{
  if(request.signedCookies?.portfolio_resume_downloaded==='yes')return response.status(429).json({error:'The resume has already been downloaded in this browser.'})
  response.cookie('portfolio_resume_downloaded','yes',{signed:true,httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',maxAge:365*24*60*60*1000,path:'/'})
  response.set({'Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff'})
  return response.download(path.join(privateAssets,'Nikhilsingh_Dhandoriya_Resume.pdf'),'Nikhilsingh_Dhandoriya_Resume.pdf')
})

app.post('/api/chat',chatLimiter,async (request, response) => {
  const question = typeof request.body?.question === 'string' ? request.body.question.trim().slice(0, 1000) : ''
  const history = Array.isArray(request.body?.history) ? request.body.history.slice(-6).filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.text === 'string').map(item => ({ role: item.role, text: item.text.slice(0, 2000) })) : []
  if (!question) return response.status(400).json({ error: 'A question is required.' })
  try {
    const result = await chatGraph.invoke({ question, history })
    return response.json({ answer: result.answer, evidence: result.evidence })
  } catch (error) {
    console.error('Chat request failed:', error instanceof Error ? error.message : 'Unknown error')
    return response.status(503).json({ error: 'The portfolio assistant is temporarily unavailable.' })
  }
})

app.use(express.static(path.join(root, 'dist'),{dotfiles:'deny',index:false,setHeaders:response=>response.setHeader('Cache-Control','public, max-age=3600')}))
app.get('*path', (_request, response) => response.sendFile(path.join(root, 'dist', 'index.html')))

const port = Number(process.env.PORT || 3001)
app.listen(port, () => console.log(`Portfolio server listening on http://localhost:${port}`))
