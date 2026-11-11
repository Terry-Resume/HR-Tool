import React from 'react'
import ReactDOM from 'react-dom/client'
import { AuthShell } from '@kato8/core/react'
import { getTool, toolUrl } from '@kato8/core'
import App from './App.jsx'
import './index.css'

const demo = import.meta.env.VITE_KATO8_DEMO === '1'
const hub = getTool('hub')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Same Clerk role gate as every Kato.8 tool; VITE_KATO8_DEMO=1 swaps it for a role switcher. */}
    <AuthShell
      appName="HR Command Center"
      roles={getTool('hr').roles}
      demo={demo}
      clerkPublishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}
      hubUrl={hub ? toolUrl('hub', name => import.meta.env[name]) : undefined}
    >
      <App />
    </AuthShell>
  </React.StrictMode>,
)
