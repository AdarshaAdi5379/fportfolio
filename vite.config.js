import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function loadChatEnv(mode) {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['GROQ_API_KEY', 'GROQ_MODEL', 'OPENROUTER_API_KEY', 'OPENROUTER_MODEL']) {
    if (env[key] && !process.env[key]) {
      process.env[key] = env[key]
    }
  }
}

function localChatApiPlugin() {
  return {
    name: 'local-chat-api',
    configureServer(server) {
      loadChatEnv(server.config.mode)
      server.middlewares.use('/api/chat', async (req, res, next) => {
        try {
          const mod = await server.ssrLoadModule('/api/chat.js')
          await mod.default(req, res)
        } catch (err) {
          next(err)
        }
      })
    },
    configurePreviewServer(server) {
      loadChatEnv('production')
      server.middlewares.use('/api/chat', async (req, res, next) => {
        try {
          const mod = await import('./api/chat.js')
          await mod.default(req, res)
        } catch (err) {
          next(err)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), localChatApiPlugin()],
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          output: {
            manualChunks: {
              three: ['three'],
            },
          },
        },
      },
}))
