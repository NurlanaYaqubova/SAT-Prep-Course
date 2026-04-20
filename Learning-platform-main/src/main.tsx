import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from './redux/store'

// Dev: autologin in normal window, but skip Incognito using stronger heuristics
if (import.meta.env.DEV) {
  const bootstrap = async () => {
    try {
      if (localStorage.getItem('token')) return

      // Heuristic 1: Storage quota (Incognito typically has very small quota)
      const isIncognitoByEstimate = async () => {
        try {
          if (navigator.storage && navigator.storage.estimate) {
            const { quota } = await navigator.storage.estimate()
            // Treat < 500MB as private
            return Boolean(quota && quota < 500 * 1024 * 1024)
          }
        } catch {}
        return false
      }

      // Heuristic 2: webkitTemporaryStorage (Chrome)
      const isIncognitoByWebkit = async () => {
        try {
          const anyNav: any = navigator as any
          if (anyNav.webkitTemporaryStorage && anyNav.webkitTemporaryStorage.queryUsageAndQuota) {
            return await new Promise<boolean>((resolve) => {
              anyNav.webkitTemporaryStorage.queryUsageAndQuota(
                (_u: number, q: number) => {
                  resolve(q > 0 && q < 500 * 1024 * 1024)
                },
                () => resolve(false)
              )
            })
          }
        } catch {}
        return false
      }

      const [byEstimate, byWebkit] = await Promise.all([
        isIncognitoByEstimate(),
        isIncognitoByWebkit(),
      ])

      const isPrivate = byEstimate || byWebkit
      if (!isPrivate) {
        localStorage.setItem('token', 'dev-token')
      }
    } catch {}
  }
  // eslint-disable-next-line @typescript-eslint/no-floating-promises
  bootstrap()
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <Provider store={store}>
   <App />
   </Provider>
 
  </StrictMode>,
)
