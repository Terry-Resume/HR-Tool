// The People view of the shared library: policies, templates and signed agreements.
import { useState } from 'react'
import { useCollection } from '../../studio/react.jsx'
import { toolUrl } from '../../studio/index.js'
import { PageHeader, PageContent, Card, Tag } from '../components/UI.jsx'
import styles from './Pages.module.css'

const COLOR = { Approved: 'green', 'In review': 'amber', Draft: 'default', Archived: 'default' }
const FILTERS = { all: ['All', () => true], review: ['Needs a decision', d => d.status !== 'Approved'], signed: ['Signed agreements', d => d.tags?.includes('signed')] }

export default function Documents() {
  const [{ docs }] = useCollection('documents')
  const [filter, setFilter] = useState('all')
  const mine = docs.filter(d => d.department === 'Leadership' && d.status !== 'Archived')
  const shown = mine.filter(FILTERS[filter][1])
  return (
    <>
      <PageHeader title="Documents" subtitle="Policies, templates and signed agreements from the studio library" actions={<a className={styles.linkButton} href={toolUrl('docs')}>Open Documents</a>} />
      <PageContent>
        <Card>
          <div className={styles.tabBar}>
            {Object.entries(FILTERS).map(([k, [label, test]]) => <button key={k} className={`${styles.tab} ${filter === k ? styles.tabActive : ''}`} onClick={() => setFilter(k)}>{label} ({mine.filter(test).length})</button>)}
          </div>
          {shown.length === 0 && <p className={styles.hireEmpty}>Nothing here yet. Agreements signed in Signing are filed here.</p>}
          {shown.map(d => (
            <div key={d._id} className={styles.hireRow}>
              <div><strong>{d.title}</strong><span>{d.summary}</span></div>
              <Tag color={COLOR[d.status]}>{d.status}</Tag>
            </div>
          ))}
        </Card>
      </PageContent>
    </>
  )
}
