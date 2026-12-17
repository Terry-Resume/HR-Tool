// Open roles are shared: Job search lists them, and applications made there arrive here.
import { useState } from 'react'
import { useCollection } from '../../studio/react.jsx'
import { gameName, uid } from '../../studio/index.js'
import { addPerson } from '../data/profiles.js'
import { PageHeader, PageContent, Card, CardHeader, Tag, Button, EATrigger } from '../components/UI.jsx'
import styles from './Pages.module.css'

const STAGES = ['Applied', 'Portfolio review', 'Interview', 'Offer', 'Hired', 'Passed']
const DEPTS = [['design', 'Design'], ['engineering', 'Engineering'], ['art', 'Art'], ['uiux', 'UI/UX'], ['audio', 'Audio'], ['executive', 'Production']]
const EMPTY = { title: '', dept: 'art', team: 'ember-coast', pay: '', summary: '' }

export default function Hiring() {
  const [roles, setRoles] = useCollection('openings')
  const [applications, setApplications] = useCollection('applications')
  const [form, setForm] = useState(null)
  const [hired, setHired] = useState(null)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const live = applications.filter(a => roles.some(r => r.id === a.roleId))

  const move = (application, stage) => {
    setApplications(all => all.map(a => (a.id === application.id ? { ...a, stage } : a)), `${application.candidate} moved to ${stage.toLowerCase()}`)
    if (stage !== 'Hired' || application.stage === 'Hired') return
    const role = roles.find(r => r.id === application.roleId)
    addPerson({ name: application.candidate, role: role.title, dept: role.dept, team: role.team, status: 'onboarding' })
    setHired({ name: application.candidate, team: role.team })
  }
  const addRole = e => {
    e.preventDefault()
    setRoles(all => [{ ...form, id: uid('role'), stage: 'Actively Hiring', urgent: false, location: 'Remote', posted: new Date().toISOString().slice(0, 10) }, ...all], `Opened the ${form.title} role`)
    setForm(null)
  }

  return (
    <>
      <PageHeader title="Hiring" subtitle={`${roles.length} open roles, ${live.filter(a => !['Hired', 'Passed'].includes(a.stage)).length} people in the pipeline`} actions={<Button variant="primary" size="sm" onClick={() => setForm(EMPTY)}>Open a role</Button>} />
      <PageContent>
        {hired && <Card><p role="status"><strong>{hired.name} is on the team.</strong> They are in People now{hired.team !== 'studio' && `, and can be given tickets on ${gameName(hired.team)} in Projects`}.</p></Card>}
        {form && (
          <Card>
            <CardHeader title="Open a role" />
            <form className={styles.hireForm} onSubmit={addRole}>
              <label>Job title<input required value={form.title} onChange={e => set('title', e.target.value)} /></label>
              <label>Department<select value={form.dept} onChange={e => set('dept', e.target.value)}>{DEPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
              <label>Game<select value={form.team} onChange={e => set('team', e.target.value)}>{['ember-coast', 'deepwell', 'closing-shift', 'studio'].map(t => <option key={t} value={t}>{gameName(t)}</option>)}</select></label>
              <label>Pay range<input required value={form.pay} onChange={e => set('pay', e.target.value)} placeholder="California law requires one in most job posts" /></label>
              <label className={styles.hireWide}>What they will do<textarea required rows={3} value={form.summary} onChange={e => set('summary', e.target.value)} /></label>
              <div><Button variant="primary">Open role</Button> <button type="button" className={styles.btnCancel} onClick={() => setForm(null)}>Cancel</button></div>
            </form>
          </Card>
        )}
        {roles.map(r => {
          const people = live.filter(a => a.roleId === r.id)
          return (
            <Card key={r.id}>
              <div className={styles.hireHead}>
                <div><h2>{r.title}</h2><p>{gameName(r.team)}, {r.location}. {r.pay}</p></div>
                <Tag color={r.urgent ? 'red' : 'teal'}>{r.urgent ? 'Urgent' : r.stage}</Tag>
              </div>
              {people.length === 0 && <p className={styles.hireEmpty}>No applications yet. The role is listed in Job search.</p>}
              {people.map(a => (
                <div key={a.id} className={styles.hireRow}>
                  <div><strong>{a.candidate}</strong><span>{a.notes || `Came from ${a.source}`}</span></div>
                  <select aria-label={`Stage for ${a.candidate}`} value={a.stage} onChange={e => move(a, e.target.value)}>{STAGES.map(s => <option key={s}>{s}</option>)}</select>
                </div>
              ))}
              <EATrigger task={`Review ${r.title} applications`} />
            </Card>
          )
        })}
      </PageContent>
    </>
  )
}
