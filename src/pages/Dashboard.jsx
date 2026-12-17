import { useCollection } from '../../studio/react.jsx'
import { STUDIO, gameName } from '../../studio/index.js'
import { COMPLIANCE_ITEMS } from '../data/studioData.js'
import { PageHeader, PageContent, Card, CardHeader, MetricCard, Grid, Avatar, Tag, Button, StatusBadge } from '../components/UI.jsx'
import styles from './Pages.module.css'

const AVATAR_COLORS = ['purple', 'teal', 'amber', 'coral', 'blue', 'purple', 'teal', 'amber']
const nice = d => (d ? new Date(`${d}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'No date')

export default function Dashboard({ onNavigate }) {
  const [people] = useCollection('people')
  const [openings] = useCollection('openings')
  const [applications] = useCollection('applications')
  const [signing] = useCollection('signing')
  const [actions] = useCollection('actions')
  const [{ projects }] = useCollection('workspace')

  const team = people.filter(p => p.status !== 'former')
  const interns = team.filter(p => p.type === 'intern').length
  const open = COMPLIANCE_ITEMS.filter(i => !i.done && ['critical', 'high'].includes(i.priority))
  const pending = signing.filter(d => d.status === 'pending')
  const inPlay = applications.filter(a => !['Hired', 'Passed'].includes(a.stage)).length
  const today = new Date().toISOString().slice(0, 10)
  const next = actions.filter(a => a.status !== 'done').sort((a, b) => (a.dueDate || '9').localeCompare(b.dueDate || '9')).slice(0, 6)

  // Who has more sprint points than time, according to Projects.
  const stretched = Object.values(projects).flatMap(p => {
    const sprint = p.sprints.find(s => s.status === 'active')
    if (!sprint) return []
    return p.members.map(m => ({ id: m.id, name: m.name, project: p.id, capacity: m.capacity, points: Object.values(p.tickets).filter(t => t.sprintId === sprint.id && t.assignee === m.id && t.status !== 'done').reduce((n, t) => n + t.points, 0) })).filter(m => m.points > m.capacity)
  }).sort((a, b) => b.points / b.capacity - a.points / a.capacity)

  return (
    <>
      <PageHeader title={`${team.length} people, three games`} subtitle={`${STUDIO.name}, ${STUDIO.location}`} actions={<Button variant="primary" size="sm" onClick={() => onNavigate('people')}>Add person</Button>} />
      <PageContent>
        <Grid cols={4}>
          <MetricCard label="Team members" value={team.length} delta={`${team.length - interns} revenue share, ${interns} interns`} deltaType="up" />
          <MetricCard label="Open roles" value={openings.length} delta={`${inPlay} in the pipeline`} deltaType="up" />
          <MetricCard label="Compliance items open" value={open.length} delta={`${open.filter(i => i.priority === 'critical').length} critical`} deltaType="warn" />
          <MetricCard label="Waiting for signature" value={pending.length} delta={pending[0] ? pending[0].recipientName : 'All signed'} deltaType={pending.length ? 'warn' : 'up'} />
        </Grid>
        <Grid cols={2}>
          <Card>
            <CardHeader title="Over capacity this sprint" />
            {stretched.length === 0 && <p>Everyone’s sprint load fits their time.</p>}
            <div className={styles.personList}>
              {stretched.slice(0, 6).map((m, i) => (
                <div key={m.project + m.id} className={styles.personRow}>
                  <Avatar initials={m.name.split(' ').map(w => w[0]).slice(0, 2).join('')} color={AVATAR_COLORS[i]} />
                  <div className={styles.personInfo}><div className={styles.personName}>{m.name}</div><div className={styles.personRole}>{gameName(m.project)}</div></div>
                  <Tag color="amber">{m.points} points, time for {m.capacity}</Tag>
                </div>
              ))}
            </div>
            <p className={styles.hireEmpty}>From sprint plans in Projects.</p>
          </Card>
          <Card>
            <CardHeader title="Next action items" />
            <div className={styles.taskList}>
              {next.map(a => (
                <div key={a.id} className={styles.taskRow}>
                  <div className={`${styles.taskDot} ${styles[a.priority === 'urgent' ? 'dot-red' : a.priority === 'decision' ? 'dot-amber' : 'dot-purple']}`} />
                  <span className={styles.taskText}>{a.task}</span>
                  <span className={styles.taskMeta}>{a.dueDate && a.dueDate < today ? 'Overdue' : nice(a.dueDate)}</span>
                </div>
              ))}
            </div>
            <p className={styles.hireEmpty}>From Assistant.</p>
          </Card>
        </Grid>
        <Card>
          <CardHeader title="Team" action="See everyone" onAction={() => onNavigate('people')} />
          <div className={styles.personGrid}>
            {team.slice(0, 9).map((m, i) => (
              <div key={m.id} className={styles.personRow}>
                <Avatar initials={m.initials} color={AVATAR_COLORS[i % 8]} />
                <div className={styles.personInfo}><div className={styles.personName}>{m.name}</div><div className={styles.personRole}>{m.role}</div></div>
                <StatusBadge status={m.status} />
              </div>
            ))}
          </div>
        </Card>
      </PageContent>
    </>
  )
}
