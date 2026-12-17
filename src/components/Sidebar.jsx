import styles from './Sidebar.module.css'
import { toolUrl } from '../../studio/index.js'

const NAV = [
  ['Team', [['dashboard', 'Dashboard'], ['people', 'People'], ['org', 'Org chart'], ['docs', 'Documents'], ['handbooks', 'Handbooks']]],
  ['Operations', [['compliance', 'Compliance'], ['hiring', 'Hiring'], ['onboarding', 'Onboarding'], ['signing', 'Signing']]],
]

export default function Sidebar({ currentPage, onNavigate }) {
  return (
    <nav className={styles.sidebar} aria-label="Views">
      {NAV.map(([section, items]) => (
        <div key={section} className={styles.navGroup}>
          <div className={styles.navLabel}>{section}</div>
          {items.map(([id, label]) => (
            <button key={id} className={`${styles.navItem} ${currentPage === id ? styles.active : ''}`} onClick={() => onNavigate(id)} aria-current={currentPage === id ? 'page' : undefined}>{label}</button>
          ))}
        </div>
      ))}
      <div className={styles.navGroup}><a className={styles.navItem} href={toolUrl('ea')}>Ask Assistant</a></div>
    </nav>
  )
}
