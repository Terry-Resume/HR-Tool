// The HR API is served from the same origin (Express in dev via the Vite proxy,
// a Vercel function in production). Links shared with recipients need the
// absolute origin.
export const API = window.location.origin

// The internal Vercel project is protected at the deployment layer.
export function apiFetch(path, init = {}) {
  return fetch(`${API}${path}`, init)
}
