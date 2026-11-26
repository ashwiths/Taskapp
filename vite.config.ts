import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { spawn } from 'node:child_process'
import fs from 'node:fs'

function incognitoLauncherPlugin(): Plugin {
  return {
    name: 'incognito-launcher',
    configureServer(server) {
      // 1. Regular System Browser launcher with Account Chooser routing and profile matching
      server.middlewares.use('/api/launch-system-browser', (req, res) => {
        let body = ''
        req.on('data', (chunk) => {
          body += chunk
        })

        req.on('end', () => {
          let targetUrl = ''
          let email = ''
          let browser = 'chrome'

          try {
            if (body) {
              const parsed = JSON.parse(body)
              targetUrl = parsed.url || ''
              email = parsed.email || ''
              browser = (parsed.browser || 'chrome').toLowerCase()
            }
          } catch {}

          if (!targetUrl) {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'URL is required' }))
            return
          }

          if (!/^https?:\/\//i.test(targetUrl)) {
            targetUrl = `https://${targetUrl}`
          }

          let finalUrl = targetUrl
          if (email && email.trim()) {
            const cleanEmail = email.trim()
            try {
              const urlObj = new URL(targetUrl)
              const host = urlObj.hostname.toLowerCase()

              if (host.includes('google.com') || host.includes('gmail.com') || host.includes('youtube.com')) {
                if (host.includes('mail.google.com')) {
                  const mailUrl = `https://mail.google.com/mail/u/?authuser=${encodeURIComponent(cleanEmail)}`
                  finalUrl = `https://accounts.google.com/AccountChooser?Email=${encodeURIComponent(cleanEmail)}&continue=${encodeURIComponent(mailUrl)}`
                } else if (host.includes('drive.google.com')) {
                  const driveUrl = `https://drive.google.com/drive/u/?authuser=${encodeURIComponent(cleanEmail)}`
                  finalUrl = `https://accounts.google.com/AccountChooser?Email=${encodeURIComponent(cleanEmail)}&continue=${encodeURIComponent(driveUrl)}`
                } else {
                  finalUrl = `https://accounts.google.com/AccountChooser?Email=${encodeURIComponent(cleanEmail)}&continue=${encodeURIComponent(targetUrl)}`
                }
              } else if (host.includes('live.com') || host.includes('office.com') || host.includes('microsoft.com')) {
                const sep = targetUrl.includes('?') ? '&' : '?'
                finalUrl = `${targetUrl}${sep}login_hint=${encodeURIComponent(cleanEmail)}`
              }
            } catch {}
          }

          const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
          const edgePathAlt = 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
          const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
          const chromePathAlt = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
          const localAppData = process.env.LOCALAPPDATA || ''

          function findProfileDir(browserType: 'chrome' | 'edge', targetEmail: string): string | null {
            try {
              if (!localAppData) return null
              const sub = browserType === 'edge' ? 'Microsoft\\Edge\\User Data\\Local State' : 'Google\\Chrome\\User Data\\Local State'
              const stateFile = `${localAppData}\\${sub}`
              if (fs.existsSync(stateFile)) {
                const stateData = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
                const infoCache = stateData?.profile?.info_cache
                if (infoCache) {
                  const emLower = targetEmail.toLowerCase()
                  for (const [dirName, prof] of Object.entries<any>(infoCache)) {
                    if (
                      prof?.user_name?.toLowerCase() === emLower ||
                      prof?.name?.toLowerCase() === emLower
                    ) {
                      return dirName
                    }
                  }
                }
              }
            } catch {}
            return null
          }

          const resolvedEdgePath = fs.existsSync(edgePath) ? edgePath : (fs.existsSync(edgePathAlt) ? edgePathAlt : null)
          const resolvedChromePath = fs.existsSync(chromePath) ? chromePath : (fs.existsSync(chromePathAlt) ? chromePathAlt : null)
          const profileDir = email ? findProfileDir(browser === 'edge' ? 'edge' : 'chrome', email) : null

          let launched = false

          if (browser === 'edge') {
            const args = profileDir ? [`--profile-directory=${profileDir}`, finalUrl] : [finalUrl]
            if (resolvedEdgePath) {
              try {
                spawn(resolvedEdgePath, args, { detached: true, stdio: 'ignore' }).unref()
                launched = true
              } catch (e) {
                console.error('Edge launch error:', e)
              }
            }
            if (!launched && resolvedChromePath) {
              try {
                spawn(resolvedChromePath, [finalUrl], { detached: true, stdio: 'ignore' }).unref()
                launched = true
              } catch (e) {
                console.error('Chrome fallback launch error:', e)
              }
            }
          } else {
            // Google Chrome
            const args = profileDir ? [`--profile-directory=${profileDir}`, finalUrl] : [finalUrl]
            if (resolvedChromePath) {
              try {
                spawn(resolvedChromePath, args, { detached: true, stdio: 'ignore' }).unref()
                launched = true
              } catch (e) {
                console.error('Chrome launch error:', e)
              }
            }
            if (!launched && resolvedEdgePath) {
              try {
                spawn(resolvedEdgePath, [finalUrl], { detached: true, stdio: 'ignore' }).unref()
                launched = true
              } catch (e) {
                console.error('Edge fallback launch error:', e)
              }
            }
          }

          if (!launched) {
            try {
              spawn('cmd', ['/C', 'start', '', finalUrl], { detached: true, stdio: 'ignore' }).unref()
              launched = true
            } catch (e) {
              console.error('cmd fallback launch error:', e)
            }
          }

          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: launched, url: finalUrl, browser }))
        })
      })

      // 2. Incognito / InPrivate test tool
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

// Ensure light wallpaper is copied to assets and public directories
const sourceWallpaper = 'C:\\Users\\infan\\.gemini\\antigravity\\brain\\dc095534-0547-4c03-9651-721da1cf6665\\light_fluid_wave_1795676283696.jpg'
const destAssets = './src/assets/light_fluid_wave.jpg'
const destPublic = './public/light_fluid_wave.jpg'

try {
  if (fs.existsSync(sourceWallpaper)) {
    if (!fs.existsSync('./src/assets')) fs.mkdirSync('./src/assets', { recursive: true })
    if (!fs.existsSync('./public')) fs.mkdirSync('./public', { recursive: true })
    fs.copyFileSync(sourceWallpaper, destAssets)
    fs.copyFileSync(sourceWallpaper, destPublic)
  }
} catch (e) {
  console.error('Wallpaper copy error:', e)
}

export default defineConfig({
  plugins: [react(), tailwindcss(), incognitoLauncherPlugin()],
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true,
  },
})
