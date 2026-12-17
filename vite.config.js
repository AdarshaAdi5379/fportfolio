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
      server.middlewares.use((req, res, next) => {
        if (req.headers.accept?.includes('text/html') && !req.url.startsWith('/api/')) {
          req.url = '/index.html'
        }
        next()
      })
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
      server.middlewares.use(async (req, res, next) => {
        const pathname = req.url.split('?')[0]
        if (pathname.startsWith('/api/') || /\.[^/]+$/.test(pathname)) return next()
        const { matchRoute } = await import('./src/utils/router.js')
        const route = matchRoute(pathname)
        if (route.is404) {
          const { readFile } = await import('node:fs/promises')
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end(await readFile('dist/404.html'))
          return
        }
        req.url = route.isHome ? '/index.html' : route.path + '.html'
        next()
      })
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
  appType: 'mpa',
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
