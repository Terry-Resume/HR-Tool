const KEY = 'k8-profiles'
const REVIEWS_KEY = 'k8-membership-reviews'

export function loadProfiles() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') }
  catch { return {} }
}

function loadReviews() {
  try { return JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}') }
  catch { return {} }
}

export function saveProfile(id, data) {
  const all = loadProfiles()
  all[id] = { ...all[id], ...data }
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function getProfile(id) {
  return loadProfiles()[id] || {}
}

export function getTeamRoster(team) {
  const profiles = loadProfiles()
  const reviews = loadReviews()
  return team.map(member => {
    const saved = profiles[member.id]
    if (!saved) return member
    const fingerprint = JSON.stringify([member.status, saved.isCurrent ?? null, saved.memberStatus ?? null])
    const confirmedCurrent = reviews[member.id]?.decision === 'current' &&
      reviews[member.id]?.fingerprint === fingerprint
    if (confirmedCurrent) {
      const status = member.status === 'former' ? 'active' : member.status
      return { ...member, ...saved, status, memberStatus: status, isCurrent: true }
    }
    return {
      ...member,
      ...saved,
      status: saved.memberStatus ?? saved.status ?? member.status,
    }
  })
}

export function getMembershipDiscrepancies(team) {
  const profiles = loadProfiles()
  return team.flatMap(member => {
    const saved = profiles[member.id]
    if (!saved) return []

    const rosterSaysCurrent = member.status !== 'former'
    const profileSaysCurrent = typeof saved.isCurrent === 'boolean'
      ? saved.isCurrent
      : saved.memberStatus
        ? saved.memberStatus !== 'former'
        : undefined
    if (profileSaysCurrent === undefined || profileSaysCurrent === rosterSaysCurrent) return []

    return [{
      member,
      fingerprint: JSON.stringify([member.status, saved.isCurrent ?? null, saved.memberStatus ?? null]),
      rosterSaysCurrent,
      profileSaysCurrent,
    }]
  })
}

export function getMembershipReview(memberId) {
  return loadReviews()[memberId] || null
}

export function saveMembershipReview(memberId, review) {
  const reviews = loadReviews()
  reviews[memberId] = review
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews))
}
