import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { spawn } from 'node:child_process'
import fs from 'node:fs'

function incognitoLauncherPlugin(): Plugin {
  return {
    name: 'incognito-launcher',
    configureServer(server) {
      server.middlewares.use('/api/open-incognito', (req, res) => {
        let body = ''
        req.on('data', (chunk) => {
          body += chunk
        })

        req.on('end', () => {
          let targetUrl = ''
          try {
            if (body) {
              const parsed = JSON.parse(body)
              targetUrl = parsed.url || ''
            } else {
              const urlObj = new URL(req.url || '', 'http://localhost:5173')
              targetUrl = urlObj.searchParams.get('url') || ''
            }
          } catch {
            const urlObj = new URL(req.url || '', 'http://localhost:5173')
            targetUrl = urlObj.searchParams.get('url') || ''
          }

          if (!targetUrl) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'URL is required' }))
            return
          }

          if (!/^https?:\/\//i.test(targetUrl)) {
            targetUrl = `https://${targetUrl}`
          }

          const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
          const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'

          let isAppMode = true
          try {
            if (body) {
              const parsed = JSON.parse(body)
              if (parsed.appMode === false) isAppMode = false
            }
          } catch {}

          const edgeArgs = isAppMode
            ? [`--app=${targetUrl}`, '-inprivate']
            : ['-inprivate', targetUrl]

          const chromeArgs = isAppMode
            ? [`--app=${targetUrl}`, '--incognito']
            : ['--incognito', targetUrl]

          let launched = false

          // Priority 1: Microsoft Edge Standalone App Shell
          if (fs.existsSync(edgePath)) {
            try {
              spawn(edgePath, edgeArgs, { detached: true, stdio: 'ignore' }).unref()
              launched = true
            } catch (e) {
              console.error('Edge launch error:', e)
            }
          }

          // Priority 2: Google Chrome Standalone App Shell
          if (!launched && fs.existsSync(chromePath)) {
            try {
              spawn(chromePath, chromeArgs, { detached: true, stdio: 'ignore' }).unref()
              launched = true
            } catch (e) {
              console.error('Chrome launch error:', e)
            }
          }

          // Priority 3: Fallback Windows cmd start
          if (!launched) {
            try {
              spawn('cmd', ['/C', 'start', 'msedge', '-inprivate', targetUrl], { detached: true, stdio: 'ignore' }).unref()
              launched = true
            } catch (e) {
              console.error('cmd start error:', e)
            }
          }

          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: launched, url: targetUrl }))
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), incognitoLauncherPlugin()],
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true,
  },
})
