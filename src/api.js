import { apiFetch as authedFetch } from '@kato8/core/react'

// The HR API is served from the same origin (Express in dev via the Vite proxy,
// a Vercel function in production). Links shared with recipients need the
// absolute origin.
export const API = window.location.origin

// Attaches the caller's Clerk session token (or the demo role) so the server can
// verify who is asking. The server, not the deployment layer, enforces access.
export function apiFetch(path, init = {}) {
  return authedFetch(`${API}${path}`, init)
}
