// The roster is the shared `people` collection, so edits made here reach every app.
import { read, uid, write } from '../../studio/index.js'

export const getTeamRoster = () => read('people').map(p => ({ ...p, memberStatus: p.status }))
export const getProfile = id => read('people').find(p => p.id === id) ?? {}

export function saveProfile(id, data) {
  const before = getProfile(id)
  const status = data.isCurrent === false ? 'former' : data.memberStatus ?? data.status ?? before.status
  const note = status === 'former' && before.status !== 'former' ? `${before.name} left the studio` : data.role && data.role !== before.role ? `${before.name} is now ${data.role}` : `Updated ${before.name}’s profile`
  write('people', all => all.map(p => (p.id === id ? { ...p, ...data, id, status } : p)), note)
}

export function addPerson(person) {
  const name = person.name.trim()
  const parts = name.split(/\s+/)
  const next = {
    type: 'revenue-share', status: 'active', location: 'Remote', timezone: 'PST', capacity: 5, email: `${name.toLowerCase().replace(/[^a-z]+/g, '.')}@lanternrow.example`,
    ...person, id: uid('p'), name, initials: (parts[0][0] + (parts.length > 1 ? parts.at(-1)[0] : '')).toUpperCase(), joinedInDemo: true,
  }
  write('people', all => [...all, next], `${name} joined as ${next.role}`)
  return next
}
