import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import People from './pages/People.jsx'
import OrgChart from './pages/OrgChart.jsx'
import Documents from './pages/Documents.jsx'
import Compliance from './pages/Compliance.jsx'
import Hiring from './pages/Hiring.jsx'
import Onboarding from './pages/Onboarding.jsx'
import Handbooks from './pages/Handbooks.jsx'
import Signing from './pages/Signing.jsx'
import Sign from './pages/Sign.jsx'
import styles from './App.module.css'

const PAGES = {
  dashboard:    Dashboard,
  people:       People,
  org:          OrgChart,
  docs:         Documents,
  compliance:   Compliance,
  hiring:       Hiring,
  onboarding:   Onboarding,
  signing:      Signing,
  handbooks:    Handbooks,
}

const readHash = () => window.location.hash.replace(/^#\/?/, '') || 'dashboard'

export default function App() {
  const [route, setRoute] = useState(readHash)
  useEffect(() => {
    const onHash = () => setRoute(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const [page, token] = route.split('/')
  if (page === 'sign') return <Sign token={token} />
  const go = id => { window.location.hash = `/${id}` }
  const Page = PAGES[page] || Dashboard

  return (
    <div className={styles.app}>
      <Sidebar currentPage={PAGES[page] ? page : 'dashboard'} onNavigate={go} />
      <div className={styles.main}>
        <Page onNavigate={go} />
      </div>
    </div>
  )
}
