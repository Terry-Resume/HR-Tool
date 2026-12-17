import React from 'react'
import ReactDOM from 'react-dom/client'
import { StudioShell } from '../studio/react.jsx'
import './index.css'
import './suite.css'
import './routes.js'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StudioShell app="hr">
      <App />
    </StudioShell>
  </React.StrictMode>,
)
