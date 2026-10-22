import { useState } from 'react'
import { TEAM, TEAMS } from '../data/studioData.js'
import { PageHeader, PageContent, Card, Avatar, Tag, Button, StatusBadge } from '../components/UI.jsx'
import ProfileModal from '../components/ProfileModal.jsx'
import {
  getMembershipDiscrepancies,
  getMembershipReview,
  getProfile,
  getTeamRoster,
  saveMembershipReview,
  saveProfile,
} from '../data/profiles.js'
import styles from './Pages.module.css'

const AVATAR_COLORS = ['purple', 'teal', 'amber', 'coral', 'blue', 'purple']
const DEPT_COLORS  = { executive:'purple', design:'teal', engineering:'blue', art:'amber', uiux:'purple', audio:'coral' }
const DEPT_LABELS  = { executive:'Executive', design:'Design', engineering:'Engineering', art:'Art', uiux:'UI/UX', audio:'Audio & Voice' }
const TEAM_COLORS  = { studio:'purple', 'last-light':'teal', corebound:'blue', 'big-boss-cleanup':'amber' }
const DEPTS = ['executive','design','engineering','art','uiux','audio']
const ACCESS_AREAS = [
  { id:'github', label:'GitHub organizations and repositories' },
  { id:'discord', label:'Discord server and work channels' },
  { id:'google-drive', label:'Google Drive files and shared drives' },
  { id:'google-calendar', label:'Google Calendar and events' },
  { id:'other', label:'Other project, finance, and studio tools' },
]

function MembershipReviewModal({ issue, onClose, onCurrent, onFormer }) {
  return (
    <div className={styles.modalOverlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>Confirm studio membership</div>
          <button className={styles.modalClose} onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className={styles.modalBody}>
          <div style={{ fontSize:14, color:'var(--text-primary)', lineHeight:1.5 }}>
            Is <strong>{issue.member.name}</strong> still with the studio?
          </div>
          <div style={{ fontSize:12, color:'var(--text-secondary)', lineHeight:1.6 }}>
            The roster and saved profile disagree: roster says {issue.rosterSaysCurrent ? 'current member' : 'former member'}, while the profile says {issue.profileSaysCurrent ? 'current member' : 'former member'}.
          </div>
          <div className={styles.modalFooter}>
            <button className={styles.btnCancel} onClick={onClose}>Decide later</button>
            <button className={styles.btnSubmit} onClick={onCurrent}>Still here — keep information unchanged</button>
            <button className={styles.btnSubmit} onClick={onFormer}>No — review and offboard</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function AccessRemovalModal({ member, onClose, onToggle }) {
  const access = member.offboardingAccess || {}
  const remaining = ACCESS_AREAS.filter(area => !access[area.id]?.removed).length

  return (
    <div className={styles.modalOverlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} style={{ width:560, maxWidth:'96vw' }}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>Access removal — {member.name}</div>
          <button className={styles.modalClose} onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className={styles.modalBody}>
          <div style={{ fontSize:12, color:'var(--text-secondary)', lineHeight:1.6 }}>
            This checklist does not revoke access automatically. Check each item only after you or an administrator has removed access and confirmed it in that service.
          </div>
          {ACCESS_AREAS.map(area => (
            <label key={area.id} style={{ display:'flex', alignItems:'flex-start', gap:10, fontSize:13, color:'var(--text-primary)' }}>
              <input
                type="checkbox"
                checked={!!access[area.id]?.removed}
                onChange={e => onToggle(member, area.id, e.target.checked)}
              />
              <span>
                {area.label}
                {access[area.id]?.verifiedAt && (
                  <span style={{ display:'block', color:'var(--text-tertiary)', fontSize:11, marginTop:2 }}>
                    Confirmed {new Date(access[area.id].verifiedAt).toLocaleString()}
                  </span>
                )}
              </span>
            </label>
          ))}
          <div style={{ fontSize:12, color:remaining ? 'var(--k8-amber)' : 'var(--k8-teal)', fontWeight:500 }}>
            {remaining ? `${remaining} access area${remaining === 1 ? '' : 's'} still need confirmation.` : 'All listed access areas have been confirmed.'}
          </div>
          <div className={styles.modalFooter}>
            <button className={styles.btnCancel} onClick={onClose}>Close checklist</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function AddMemberModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name:'', role:'', dept:'design', location:'', status:'active', type:'revenue-share', team:'studio' })
  const set = (f, v) => setForm(p => ({ ...p, [f]: v }))
  const submit = e => {
    e.preventDefault()
    const words = form.name.trim().split(' ').filter(Boolean)
    const initials = words.length >= 2
      ? (words[0][0] + words[words.length-1][0]).toUpperCase()
      : form.name.slice(0, 2).toUpperCase()
    onAdd({ id:`tm-${Date.now()}`, name:form.name.trim(), initials, role:form.role.trim(), dept:form.dept, location:form.location.trim(), status:form.status, type:form.type, team:form.team })
    onClose()
  }
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>Add team member</div>
          <button className={styles.modalClose} onClick={onClose}>×</button>
        </div>
        <form onSubmit={submit} className={styles.modalBody}>
          <div className={styles.formRow}><label>Full name</label><input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Jamie Chen" autoFocus /></div>
          <div className={styles.formRow}><label>Role / title</label><input required value={form.role} onChange={e => set('role', e.target.value)} placeholder="e.g. Motion Designer" /></div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div className={styles.formRow}>
              <label>Department</label>
              <select value={form.dept} onChange={e => set('dept', e.target.value)}>
                {DEPTS.map(d => <option key={d} value={d}>{DEPT_LABELS[d]}</option>)}
              </select>
            </div>
            <div className={styles.formRow}>
              <label>Project team</label>
              <select value={form.team} onChange={e => set('team', e.target.value)}>
                {TEAMS.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </div>
            <div className={styles.formRow}>
              <label>Type</label>
              <select value={form.type} onChange={e => set('type', e.target.value)}>
                <option value="revenue-share">Revenue share</option>
                <option value="intern">Intern</option>
              </select>
            </div>
            <div className={styles.formRow}>
              <label>Status</label>
              <select value={form.status} onChange={e => set('status', e.target.value)}>
                <option value="active">Active</option>
                <option value="onboarding">Onboarding</option>
              </select>
            </div>
          </div>
          <div className={styles.formRow}><label>Location</label><input required value={form.location} onChange={e => set('location', e.target.value)} placeholder="e.g. Los Angeles, CA or Remote" /></div>
          <div className={styles.modalFooter}>
            <button type="button" className={styles.btnCancel} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.btnSubmit}>Add member</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function People() {
  const [viewMode, setViewMode] = useState('dept')
  const [rosterFilter, setRosterFilter] = useState('current')
  const [deptFilter, setDeptFilter] = useState('all')
  const [teamFilter, setTeamFilter] = useState('all')
  const [team, setTeam] = useState(() => getTeamRoster(TEAM))
  const [showAdd, setShowAdd] = useState(false)
  const [profileTarget, setProfileTarget] = useState(null)
  const [offboardingMode, setOffboardingMode] = useState(false)
  const [reviewTarget, setReviewTarget] = useState(null)
  const [offboardingTarget, setOffboardingTarget] = useState(null)

  const activeCount = team.filter(m => m.status !== 'former').length
  const formerCount = team.length - activeCount
  const roster = team.filter(m => rosterFilter === 'former' ? m.status === 'former' : m.status !== 'former')
  const filtered = roster.filter(m => {
    if (viewMode === 'dept' && deptFilter !== 'all' && m.dept !== deptFilter) return false
    if (viewMode === 'team' && teamFilter !== 'all' && m.team !== teamFilter) return false
    return true
  })
  const internCount  = roster.filter(m => m.type === 'intern').length
  const revenueCount = roster.filter(m => m.type === 'revenue-share').length
  const discrepancies = getMembershipDiscrepancies(TEAM).filter(issue =>
    getMembershipReview(issue.member.id)?.fingerprint !== issue.fingerprint
  )

  const addMember = member => setTeam(p => [...p, member])

  const openProfile = (m, i) => setProfileTarget({ member: m, avatarIdx: i })

  const handleProfileSave = updated => {
    const archived = updated.isCurrent === false || updated.memberStatus === 'former' || updated.status === 'former'
    const original = TEAM.find(member => member.id === updated.id)
    saveMembershipReview(updated.id, {
      fingerprint: JSON.stringify([original?.status, updated.isCurrent ?? null, updated.memberStatus ?? null]),
      decision: archived ? 'former' : 'current',
      reviewedAt: new Date().toISOString(),
    })
    if (archived) {
      const existing = getProfile(updated.id)
      saveProfile(updated.id, {
        ...updated,
        isCurrent: false,
        memberStatus: 'former',
        status: 'former',
        offboardedAt: existing.offboardedAt || new Date().toISOString(),
        offboardingAccess: existing.offboardingAccess || {},
      })
    }
    const nextTeam = getTeamRoster(TEAM)
    setTeam(nextTeam)
    if (archived) {
      setOffboardingTarget(nextTeam.find(m => m.id === updated.id))
    }
    setProfileTarget(null)
    setOffboardingMode(false)
  }

  const startOffboarding = (member, avatarIdx = 0) => {
    setProfileTarget({ member, avatarIdx })
    setOffboardingMode(true)
    setReviewTarget(null)
  }

  const handleReviewCurrent = () => {
    saveMembershipReview(reviewTarget.member.id, {
      fingerprint: reviewTarget.fingerprint,
      decision: 'current',
      reviewedAt: new Date().toISOString(),
    })
    setTeam(getTeamRoster(TEAM))
    setReviewTarget(null)
  }

  const handleReviewFormer = () => startOffboarding(reviewTarget.member)

  const toggleAccessRemoval = (member, areaId, removed) => {
    const current = getProfile(member.id)
    const access = { ...(current.offboardingAccess || {}) }
    access[areaId] = removed
      ? { removed: true, verifiedAt: new Date().toISOString() }
      : { removed: false, verifiedAt: null }
    saveProfile(member.id, { offboardingAccess: access })
    const updatedMember = { ...member, offboardingAccess: access }
    setOffboardingTarget(updatedMember)
    setTeam(getTeamRoster(TEAM))
  }

  const openAccessChecklist = member => {
    setOffboardingTarget({ ...member, offboardingAccess: getProfile(member.id).offboardingAccess || {} })
  }

  const renderMemberCard = (m, i) => (
    <div
      key={m.id}
      className={`${styles.memberCard} ${styles.memberCardClickable}`}
      onClick={() => openProfile(m, i)}
      title="Click to view profile"
    >
      <Avatar initials={m.initials} color={AVATAR_COLORS[i % AVATAR_COLORS.length]} size="lg" />
      <div className={styles.memberInfo}>
        <div className={styles.memberName}>{m.name}</div>
        <div className={styles.memberMeta}>{m.role}{m.location ? ` · ${m.location}` : ''}</div>
        <div className={styles.memberTags}>
          <Tag color={DEPT_COLORS[m.dept] || 'default'}>{DEPT_LABELS[m.dept] || m.dept}</Tag>
          {m.team && <Tag color={TEAM_COLORS[m.team] || 'default'}>{TEAMS.find(t => t.id === m.team)?.label || m.team}</Tag>}
          {m.type === 'intern' ? <Tag color="purple">Intern</Tag> : <Tag color="blue">Rev share</Tag>}
          <StatusBadge status={m.status} />
        </div>
      </div>
      {m.status === 'former'
        ? <button className={styles.btnCancel} onClick={e => { e.stopPropagation(); openAccessChecklist(m) }}>Access checklist</button>
        : <div style={{ fontSize:11, color:'var(--text-tertiary)', flexShrink:0 }}>View →</div>}
    </div>
  )

  return (
    <>
      <PageHeader
        title="People"
        subtitle={`${activeCount} current members · ${formerCount} former records retained · ${revenueCount} revenue share · ${internCount} interns`}
        actions={<Button variant="primary" size="sm" onClick={() => setShowAdd(true)}>+ Add member</Button>}
      />
      <PageContent>
        {discrepancies.length > 0 && (
          <Card style={{ border:'1px solid var(--k8-amber)' }}>
            <div style={{ fontSize:14, fontWeight:600, color:'var(--text-primary)', marginBottom:6 }}>
              Membership needs review ({discrepancies.length})
            </div>
            <div style={{ fontSize:12, color:'var(--text-secondary)', marginBottom:10 }}>
              Saved profile and roster status disagree. Confirm each person before changing their record.
            </div>
            {discrepancies.map(issue => (
              <div key={issue.member.id} className={styles.taskRow}>
                <span className={styles.taskText}>{issue.member.name}</span>
                <span className={styles.taskMeta}>
                  Roster: {issue.rosterSaysCurrent ? 'current' : 'former'} · Profile: {issue.profileSaysCurrent ? 'current' : 'former'}
                </span>
                <button className={styles.btnSubmit} onClick={() => setReviewTarget(issue)}>Review</button>
              </div>
            ))}
          </Card>
        )}

        <div className={styles.tabBar}>
          <button className={`${styles.tab} ${rosterFilter==='current'?styles.tabActive:''}`} onClick={() => setRosterFilter('current')}>
            Current members ({activeCount})
          </button>
          <button className={`${styles.tab} ${rosterFilter==='former'?styles.tabActive:''}`} onClick={() => setRosterFilter('former')}>
            Former members — retained on file ({formerCount})
          </button>
        </div>

        <div className={styles.viewToggleBar}>
          <div className={styles.viewToggleGroup}>
            <button className={`${styles.viewToggleBtn} ${viewMode==='dept'?styles.viewToggleActive:''}`} onClick={() => setViewMode('dept')}>By Department</button>
            <button className={`${styles.viewToggleBtn} ${viewMode==='team'?styles.viewToggleActive:''}`} onClick={() => setViewMode('team')}>By Project Team</button>
          </div>
        </div>

        {viewMode === 'dept' && (
          <>
            <div className={styles.tabBar}>
              <button className={`${styles.tab} ${deptFilter==='all'?styles.tabActive:''}`} onClick={() => setDeptFilter('all')}>
                All ({roster.length})
              </button>
              {DEPTS.map(f => {
                const count = team.filter(m => m.dept === f).length
                return (
                  <button key={f} className={`${styles.tab} ${deptFilter===f?styles.tabActive:''}`} onClick={() => setDeptFilter(f)}>
                    {DEPT_LABELS[f]} {count > 0 && `(${count})`}
                  </button>
                )
              })}
            </div>
            <Card>
              {filtered.length === 0
                ? <div style={{ padding:'24px 0', textAlign:'center', color:'var(--text-secondary)', fontSize:13 }}>No members in this department.</div>
                : filtered.map((m, i) => renderMemberCard(m, i))}
            </Card>
          </>
        )}

        {viewMode === 'team' && (
          <>
            <div className={styles.tabBar}>
              <button className={`${styles.tab} ${teamFilter==='all'?styles.tabActive:''}`} onClick={() => setTeamFilter('all')}>
                All ({roster.length})
              </button>
              {TEAMS.map(t => {
                const count = team.filter(m => m.team === t.id).length
                return (
                  <button key={t.id} className={`${styles.tab} ${teamFilter===t.id?styles.tabActive:''}`} onClick={() => setTeamFilter(t.id)}>
                    {t.label} {count > 0 && `(${count})`}
                  </button>
                )
              })}
            </div>
            {teamFilter === 'all' ? (
              TEAMS.map(t => {
                const members = team.filter(m => m.team === t.id)
                if (!members.length) return null
                return (
                  <div key={t.id} className={styles.teamGroupSection}>
                    <div className={styles.teamGroupHeader}>
                      <span className={styles.teamGroupIcon}>{t.icon}</span>
                      <span className={styles.teamGroupLabel}>{t.label}</span>
                      <span className={styles.teamGroupCount}>{members.length} members</span>
                      <div className={styles.teamGroupDesc}>{t.desc}</div>
                    </div>
                    <Card>
                      {members.map((m, i) => renderMemberCard(m, i))}
                    </Card>
                  </div>
                )
              })
            ) : (
              <Card>
                {filtered.length === 0
                  ? <div style={{ padding:'24px 0', textAlign:'center', color:'var(--text-secondary)', fontSize:13 }}>No members on this team.</div>
                  : filtered.map((m, i) => renderMemberCard(m, i))}
              </Card>
            )}
          </>
        )}
      </PageContent>

      {showAdd && <AddMemberModal onClose={() => setShowAdd(false)} onAdd={addMember} />}
      {profileTarget && (
        <ProfileModal
          member={profileTarget.member}
          avatarIdx={profileTarget.avatarIdx}
          offboardingMode={offboardingMode}
          onClose={() => { setProfileTarget(null); setOffboardingMode(false) }}
          onSave={handleProfileSave}
        />
      )}
      {reviewTarget && (
        <MembershipReviewModal
          issue={reviewTarget}
          onClose={() => setReviewTarget(null)}
          onCurrent={handleReviewCurrent}
          onFormer={handleReviewFormer}
        />
      )}
      {offboardingTarget && (
        <AccessRemovalModal
          member={offboardingTarget}
          onClose={() => setOffboardingTarget(null)}
          onToggle={toggleAccessRemoval}
        />
      )}
    </>
  )
}
