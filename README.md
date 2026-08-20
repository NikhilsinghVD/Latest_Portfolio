# Nikhilsingh Dhandoriya — Portfolio

Interactive portfolio for Nikhilsingh Dhandoriya, Module Lead and Senior Frontend Engineer. The application includes multilingual portfolio sections, an accessible responsive interface, and a resume-grounded recruiter chatbot built with LangChain.js, LangGraph.js, and Groq.

## Local development

Copy `.env.example` to `.env` and provide a server-side Groq API key.

```bash
npm install
npm run server
npm run dev
```

The frontend runs through Vite and proxies `/api` requests to the Express server on port 3001.

## Verification

```bash
npm test
npm run test:coverage
npm run lint
npm run build
```

## Production

```bash
npm run build
npm start
```

Set `GROQ_API_KEY`, `GROQ_MODEL`, `PORT`, and a long random `DOWNLOAD_COOKIE_SECRET` in the hosting provider. Never expose secrets through `VITE_` variables.
