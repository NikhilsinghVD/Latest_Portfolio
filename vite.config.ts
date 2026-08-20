import react from '@vitejs/plugin-react'
import { loadEnv, type Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

const rejectClientSecrets = (): Plugin => ({
  name: 'reject-client-secrets',
  config: (_, { mode }) => {
    const env = loadEnv(mode, '.', '')
    const exposed = Object.keys(env).filter(
      (key) => /^(VITE_|PUBLIC_)/.test(key) && /(KEY|SECRET|TOKEN|PASSWORD|GROQ)/i.test(key),
    )

    if (exposed.length) {
      throw new Error(`Refusing to expose secret-like client variables: ${exposed.join(', ')}`)
    }
  },
})
export default defineConfig({
  plugins: [rejectClientSecrets(), react()],
  envPrefix: 'PUBLIC_',
  build: { sourcemap: false },
  server: { proxy: { '/api': 'http://localhost:3001' } },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    clearMocks: true,
    coverage: { provider: 'v8', reporter: ['text', 'html'] },
  },
})
