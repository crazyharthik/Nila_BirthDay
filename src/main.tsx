import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/fraunces/soft.css'
import '@fontsource-variable/fraunces/soft-italic.css'
import '@fontsource-variable/cinzel/wght.css'
import '@fontsource-variable/nunito/wght.css'
import '@fontsource-variable/caveat/wght.css'
import './index.css'

import App from './App'
import { UnlockGate } from './components/layout/UnlockGate'

// Dev-only model sheet at /?sheet. The branch is removed from production builds.
const CharacterSheet = import.meta.env.DEV ? lazy(() => import('./dev/CharacterSheet')) : null
const showSheet = CharacterSheet && new URLSearchParams(window.location.search).has('sheet')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {showSheet && CharacterSheet ? (
      <Suspense fallback={null}>
        <CharacterSheet />
      </Suspense>
    ) : (
      // Locked until the unlock time and the secret password (see UnlockGate.tsx); in development, /?nogate skips it.
      <UnlockGate>
        <App />
      </UnlockGate>
    )}
  </StrictMode>,
)
