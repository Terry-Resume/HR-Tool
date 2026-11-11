# Kato.8 Studios — HR Command Center

People operations for a revenue-share game studio: roster, org chart, a 20-item California compliance checklist,
onboarding workflows, document signing, a handbook library and an AI Executive Assistant that can read and
change the studio's action items.

> Part of the **Kato.8 internal-tools suite** (ten tools plus the [`central-command`](https://github.com/Terry-Resume/central-command)
> hub), all built on [`@kato8/core`](https://github.com/Terry-Resume/kato8-core) for auth, model config and shared data.
> The public build runs entirely on a **fictional 39-person studio** in demo mode, with no keys or real records.

## Try it (no accounts, no keys)

```bash
npm install
KATO8_DEMO=1 VITE_KATO8_DEMO=1 npm run dev     # UI on :5173, API on :3001
```

A banner at the bottom of the screen switches between `super_admin`, `team_lead`, `social_media_manager` and `member`.
The server applies the same 401/403 rules as production, so switching to `member` shows the real access model
(members can read the team and action items; only leads can edit actions; only admins reach signing, onboarding, Drive and the EA).
Demo data lives in memory and is reset on restart.

## Access control

Every `/api` route verifies a Clerk session token and the user's `publicMetadata.role` through `@kato8/core/server`.
The check **fails closed**: if Clerk is not configured the API answers `503`, never "allowed".

| Route group | Roles |
| --- | --- |
| `GET /api/team`, `/api/summary`, `/api/actions` | super_admin, team_lead, social_media_manager, member |
| `POST/PATCH/DELETE /api/actions*` | super_admin, team_lead |
| Everything else under `/api` (signing admin, onboarding, Drive, EA agent) | super_admin |
| `/api/health`, `/api/ping`, `/sign/*`, `/api/signing/token/*`, `/onboard/*`, `/auth/google/callback` | public (token- or state-protected) |

Because the API enforces roles itself, Vercel Deployment Protection is defence in depth rather than the only gate, and the
tokenised signing and onboarding links can live on the same deployment.

## Stack

- **React 18** + **Vite** — fast, modular frontend
- **React Router** — client-side navigation
- **CSS Modules** — scoped styling, zero runtime
- **No external UI library** — custom design system matching the studio aesthetic

## Features

| Module | Description |
|--------|-------------|
| Dashboard | Metrics, priority tasks, EA agent banner, integration status |
| People | Team roster, revenue share status, department filtering |
| Org Chart | Full studio org with open roles flagged |
| Documents | Vault of all templates and signed agreements |
| Compliance | 20-item CA compliance checklist, filterable, trackable |
| Hiring | Open roles pipeline (Notion-based, no ATS subscription) |
| Onboarding | Phase-by-phase workflow with EA triggers, progress tracking |
| Integrations | Setup guide for DocuSign, Google Drive, Discord, Notion, EA Agent |
| EA Agent | Quick commands and automated workflow status |

### Membership review and offboarding

The People page prompts for confirmation when a saved profile's current/former
flag conflicts with the roster. Confirming that someone is still with the studio
does not edit their profile; confirming that they have left opens the profile
editor, archives them as a former member, and retains their information in the
former-members view.

The offboarding checklist tracks human confirmation of access removal for
GitHub, Discord, Google Drive, Google Calendar/events, and other studio tools.
It does not revoke access itself. Administrators must remove accounts and
permissions directly in each service. Profile edits, review acknowledgements,
and checklist state currently use browser local storage and are not shared
between users or devices.

## Integrations

| Service | Status | Purpose |
|---------|--------|---------|
| DocuSign | ✅ Active | Revenue Share, IP Assignment, NDA signing |
| Google Drive | ✅ Active | HR document storage |
| Google Calendar | ✅ Active | Scheduling, compliance deadlines |
| Discord | 🔧 Setup needed | Team comms, #hr-ops notifications |
| EA Agent | ✅ Active | AI automation across all modules |
| Notion | 🔧 Setup needed | Hiring pipeline (replaces Greenhouse) |

## Environment

| Variable | Purpose |
| --- | --- |
| `CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Verify sessions and read roles (server). `VITE_CLERK_PUBLISHABLE_KEY` for the browser |
| `ANTHROPIC_API_KEY` | EA agent. The model comes from `ANTHROPIC_MODEL` (default set in `@kato8/core`), never from the client |
| `BLOB_READ_WRITE_TOKEN` | Private Vercel Blob store for records (file storage locally) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `APP_URL` | Optional Drive integration |
| `KATO8_DEMO` / `VITE_KATO8_DEMO` | Demo mode. Ignored whenever `CLERK_SECRET_KEY` is set |

See `.env.example`.

## Develop

```bash
npm test        # node:test: role matrix, public routes, fail-closed behaviour (spawns the real server)
npm run lint
npm run build
```

## Security notes

- One high-severity advisory chain (`zod` via `@vercel/blob`) has no non-breaking fix upstream; it affects schema validation inside Vercel's own client, not request handling here. CI fails on critical advisories only.
- Profile edits, membership-review acknowledgements and offboarding checklist state are stored in browser local storage and are not shared between users.
- Real deployments keep records in the private Blob store; none of the demo roster is real.

## EA Agent integration

The EA agent streams from `POST /api/ea` and calls the same action-tracker tools as the standalone Executive Assistant app
(which syncs with this API's `/api/actions`). See `src/pages/EAAgent.jsx` for the quick commands.
Legal review lives in the Legal Agent tool; this app no longer carries a duplicate endpoint.

## License

MIT. All people and records in the demo are invented.
