import 'dotenv/config'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chatGraph } from './chatGraph.mjs'

const app = express()
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
app.disable('x-powered-by')
app.use(express.json({ limit: '32kb' }))

app.post('/api/chat', async (request, response) => {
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

app.use(express.static(path.join(root, 'dist')))
app.get('*path', (_request, response) => response.sendFile(path.join(root, 'dist', 'index.html')))

const port = Number(process.env.PORT || 3001)
app.listen(port, () => console.log(`Portfolio server listening on http://localhost:${port}`))

