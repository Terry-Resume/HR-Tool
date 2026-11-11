// Studio data for the HR platform.
//
// The roster, project teams, open roles and org chart come from @kato8/core, the
// same fictional demo studio every other Kato.8 tool reads, so the numbers in
// the dashboard, the org chart, the EA prompt and the hub can never disagree.
// Real deployments keep their data in the private HR store, not in this repo.
import { TEAM as ACTIVE_TEAM, FORMER_MEMBERS, TEAMS, OPEN_ROLES, ORG } from '@kato8/core'

// Former members stay in the list (status: 'former') so the membership-review
// and offboarding flows have something to act on.
export const TEAM = [...ACTIVE_TEAM, ...FORMER_MEMBERS]
export { TEAMS, OPEN_ROLES, ORG }


// ─── COMPLIANCE ───────────────────────────────────────────────────────────────
export const COMPLIANCE_ITEMS = [
  { id:'c-001', cat:'employment', title:'Update handbook — CA SB 553 (Workplace Violence Prevention)', desc:'All CA employers need a written Workplace Violence Prevention Plan. Must include incident response and investigation procedures.', priority:'critical', due:'2026-05-06', done:false },
  { id:'c-002', cat:'employment', title:'Pay transparency policy — CA SB 1162', desc:'All CA job postings must include pay scale ranges. Revenue share % counts as compensation — must be disclosed on all listings.', priority:'high', due:null, done:false },
  { id:'c-003', cat:'employment', title:'FLSA exempt / non-exempt classification review', desc:'All team members correctly classified. Revenue share collaborators documented per CA AB 5 contractor tests.', priority:'done', due:null, done:true },
  { id:'c-004', cat:'employment', title:'CA AB 5 independent contractor classification', desc:'All revenue share participants reviewed against AB 5 ABC test. Creative professional exemptions documented.', priority:'done', due:null, done:true },
  { id:'c-005', cat:'employment', title:'At-will acknowledgment in all agreements', desc:'All active agreements include CA at-will language where applicable.', priority:'done', due:null, done:true },
  { id:'c-006', cat:'docs', title:'IP Assignment Agreements — pending signatures', desc:'Multiple team members have unsigned IP Assignment Agreements. Critical for a creative studio — all work must be legally assigned.', priority:'critical', due:'Overdue', done:false },
  { id:'c-007', cat:'docs', title:'Revenue Share Agreements — verify all members signed', desc:'Verify every active team member has a fully executed Revenue Share Agreement on file.', priority:'high', due:null, done:false },
  { id:'c-008', cat:'docs', title:'NDA renewal — expires December 1', desc:'Studio-wide NDA template expires December 1. Requires review and re-execution with all active members.', priority:'high', due:'2026-06-01', done:false },
  { id:'c-009', cat:'docs', title:'NDAs on file — all current members', desc:'Confirm all active members have signed current NDA.', priority:'high', due:null, done:false },
  { id:'c-010', cat:'docs', title:'Revenue Share Agreement templates current', desc:'Offer letter and revenue share templates reviewed and current.', priority:'done', due:null, done:true },
  { id:'c-011', cat:'safety', title:'IIPP — Injury and Illness Prevention Program annual review', desc:'CA requires a written IIPP for all employers. Annual review due. Covers hazard assessment, training, and recordkeeping.', priority:'high', due:null, done:false },
  { id:'c-012', cat:'safety', title:'Ergonomics policy for workstations', desc:'CA ergonomics regulation (Title 8, §5110) — important for animation/3D art studio with repetitive computer work across remote and local members.', priority:'medium', due:null, done:false },
  { id:'c-013', cat:'safety', title:'Emergency evacuation plan posted', desc:'Studio evacuation routes posted and communicated to all team members.', priority:'done', due:null, done:true },
  { id:'c-014', cat:'privacy', title:'CCPA privacy notice for collaborators', desc:'CA CCPA requires a privacy notice explaining what personal data is collected and how it is used — applies to all collaborators.', priority:'high', due:null, done:false },
  { id:'c-015', cat:'privacy', title:'Data retention & deletion policy', desc:'Policy defining how long agreements, communications, and project files are retained and procedures for secure deletion.', priority:'medium', due:null, done:false },
  { id:'c-016', cat:'privacy', title:'Secure HR file storage — Google Drive access controls', desc:'HR records in restricted Google Drive with role-based access. Only Studio Head and HR can access full member files.', priority:'done', due:null, done:true },
  { id:'c-017', cat:'agreements', title:'Revenue share % documented per member', desc:'Each revenue share team member must have their revenue share percentage formally documented in their signed agreement.', priority:'high', due:null, done:false },
  { id:'c-018', cat:'agreements', title:'Revenue definition clause — clear and agreed', desc:'Agreements define "gross revenue", "net revenue", payout triggers, and dispute resolution process.', priority:'high', due:null, done:false },
  { id:'c-019', cat:'agreements', title:'Vesting or cliff terms — documented', desc:'If revenue share has any vesting schedule or cliff, it must be explicitly documented to avoid future disputes.', priority:'medium', due:null, done:false },
  { id:'c-020', cat:'agreements', title:'Offboarding clause — what happens to share if member leaves', desc:'All agreements cover what happens to a member\'s revenue share upon voluntary or involuntary exit.', priority:'high', due:null, done:false },
]

// ─── ONBOARDING PHASES ────────────────────────────────────────────────────────
export const ONBOARDING_PHASES = [
  {
    id:'pre', label:'Pre-hire', title:'Pre-hire preparation',
    desc:'Everything to complete before the new collaborator\'s first day. Strong pre-hire prevents chaotic Day 1s.',
    tasks:[
      { id:'ob-01', title:'Send Revenue Share Agreement for signature', desc:'Send via the signing portal. Include % terms, payout triggers, IP clause, and offboarding terms. Do not start work until signed.', owner:'HR' },
      { id:'ob-02', title:'Send IP Assignment Agreement', desc:'All creative work produced must be legally assigned to Kato.8 Studios. Critical — send via the signing portal alongside Revenue Share.', owner:'HR' },
      { id:'ob-03', title:'Send NDA', desc:'Current NDA template. Covers studio projects, client relationships, and unreleased work.', owner:'HR' },
      { id:'ob-04', title:'Discord invite — all relevant channels', desc:'Add to #general, #creative or relevant dept channel, #projects, and DM with welcome context.', owner:'IT' },
      { id:'ob-05', title:'Google Workspace account setup', desc:'Create @kato8studios.com email. Add to relevant Drive folders: projects, assets, style guides, handbooks.', owner:'IT' },
      { id:'ob-06', title:'Assign onboarding buddy', desc:'Pair with an experienced team member in the same department. Brief the buddy on their role.', owner:'Manager' },
    ],
  },
  {
    id:'day1', label:'Day 1', title:'Day 1 — orientation & setup',
    desc:'Goal: new collaborator feels welcomed, can access everything, and understands the studio\'s work and culture by end of day.',
    tasks:[
      { id:'ob-07', title:'Studio / virtual tour + team introductions', desc:'Walk through all departments via Discord video. Introduce to studio head and department leads.', owner:'Manager + HR' },
      { id:'ob-08', title:'Confirm all documents signed', desc:'Verify Revenue Share Agreement, IP Assignment, and NDA are all fully executed before any creative work begins.', owner:'HR' },
      { id:'ob-09', title:'Workstation + software access', desc:'Confirm access to all required tools: Adobe CC, Autodesk Maya, ZBrush, project management tools, render farm if applicable.', owner:'IT' },
      { id:'ob-10', title:'Creative workflow walkthrough', desc:'Walk through studio pipeline: brief → concept → production → review → delivery. Show asset naming conventions and handoff process.', owner:'Creative Lead' },
      { id:'ob-11', title:'Security & IP practices briefing', desc:'Password hygiene, VPN policy, no client assets on personal devices, social media policy re: unreleased work.', owner:'IT + HR' },
    ],
  },
  {
    id:'week1', label:'Week 1', title:'Week 1 — ramp-up & context',
    desc:'Shift from logistics to immersion. New collaborator should understand the studio\'s work, aesthetic direction, and what success looks like in their role.',
    tasks:[
      { id:'ob-12', title:'30-60-90 day goals set with manager', desc:'Formal meeting to align on expectations. 3–5 measurable goals for 30, 60, 90 days. Signed off by both parties.', owner:'Manager + Member' },
      { id:'ob-13', title:'Review active studio projects + reel', desc:'Walk through current project briefs, style guides, and studio reel. Department lead presents the aesthetic DNA and quality bar.', owner:'Lead' },
      { id:'ob-14', title:'Handbook read & confirm', desc:'New collaborator reads and acknowledges the studio handbook — PTO (for future use), communication norms, review process.', owner:'Member' },
      { id:'ob-15', title:'First task assigned', desc:'Assign a scoped, achievable first task with real output. Builds confidence and gives manager a first signal on workflow fit.', owner:'Manager' },
      { id:'ob-16', title:'End-of-week buddy check-in', desc:'Informal Discord call with buddy. What went well? What was confusing? Any blockers? Buddy flags anything to manager.', owner:'Buddy' },
    ],
  },
  {
    id:'day30', label:'Day 30', title:'Day 30 check-in',
    desc:'First formal milestone. Two-way conversation about fit, satisfaction, and trajectory. Catch friction early before it becomes a separation.',
    tasks:[
      { id:'ob-17', title:'30-day structured check-in meeting', desc:'Review 30-day goals, two-way feedback, address concerns, confirm role clarity, set 60-day goals.', owner:'HR + Manager' },
      { id:'ob-18', title:'New collaborator experience survey', desc:'5-question survey: onboarding clarity, tool readiness, team integration, role clarity, overall NPS.', owner:'HR' },
      { id:'ob-19', title:'Confirm all documents complete', desc:'Final audit: Revenue Share, IP Assignment, NDA all signed. Google Drive access confirmed. Discord fully set up.', owner:'HR' },
      { id:'ob-20', title:'Transition to fully active status', desc:'Close onboarding phase. Member moved to Active. Next milestone: 90-day review.', owner:'HR' },
    ],
  },
]

// ─── INTEGRATIONS ─────────────────────────────────────────────────────────────
export const INTEGRATIONS = [
  {
    id:'signing', name:'In-House Signing', category:'e-Signatures', status:'active', priority:1, icon:'✍️', color:'#FAEEDA',
    desc:'Native signing platform built into the HR Tool. Revenue Share, IP Assignment, NDA, and Offer Letters — sent and signed in the browser.',
    capabilities:['Revenue Share Agreements','IP Assignments','NDAs','Offer Letters','Audit trail'],
    setupSteps:[
      { done:true,  text:'Signing platform live at /signing' },
      { done:true,  text:'Revenue Share Agreement template active' },
      { done:true,  text:'IP Assignment template active' },
      { done:true,  text:'NDA template active' },
      { done:false, text:'Auto-file signed docs to Google Drive /HR/Signed/' },
    ],
  },
  {
    id:'gdrive', name:'Google Drive', category:'Document Storage', status:'active', priority:1, icon:'📁', color:'#E1F5EE',
    desc:'HR document backbone. All agreements, templates, compliance docs, and member files stored here with role-based access.',
    capabilities:['Document storage','Template library','Signed agreement archive','EA agent read access'],
    setupSteps:[
      { done:true,  text:'Connected to EA Agent' },
      { done:true,  text:'HR folder structure created' },
      { done:false, text:'Auto-receive signed docs from signing platform' },
      { done:false, text:'Expiry tracking sheet for agreements' },
    ],
  },
  {
    id:'gcal', name:'Google Calendar', category:'Scheduling', status:'active', priority:1, icon:'📅', color:'#E6F1FB',
    desc:'Powers all HR scheduling — onboarding milestones, compliance deadlines, performance check-ins, review cycles.',
    capabilities:['Compliance deadline tracking','Onboarding milestones','Review cycles','EA scheduling'],
    setupSteps:[
      { done:true,  text:'Connected to EA Agent' },
      { done:false, text:'Compliance deadline calendar created' },
      { done:false, text:'Onboarding milestone events for new hires' },
    ],
  },
  {
    id:'social-dash', name:'Social Media Dashboard', category:'Marketing', status:'active', priority:2, icon:'📊', color:'#E1F5EE',
    desc:'Kato.8 Studios social media command center. Team data, assignees, and content pipeline sync with the HR platform.',
    capabilities:['Team member sync','Content calendar','Platform analytics','AI content agent'],
    setupSteps:[
      { done:true,  text:'Social Media Dashboard deployed' },
      { done:true,  text:'Team data endpoint at /api/team' },
      { done:false, text:'Live assignee sync from HR Tool' },
      { done:false, text:'Social media metrics feed into team dashboard' },
    ],
  },
  {
    id:'discord', name:'Discord', category:'Team Communications', status:'active', priority:2, icon:'💬', color:'#EEEDFE',
    desc:'Primary team communication platform. HR notifications, onboarding welcome, and EA Agent announcements route through Discord.',
    capabilities:['HR notifications','Onboarding announcements','EA Agent alerts','Team comms'],
    setupSteps:[
      { done:true,  text:'#general channel active' },
      { done:false, text:'Create private #hr-ops channel (HR + Studio Head only)' },
      { done:false, text:'Connect EA Agent via Discord webhook' },
      { done:false, text:'Set compliance deadline bot reminders' },
    ],
  },
  {
    id:'ea-agent', name:'Executive Assistant Agent', category:'AI Automation', status:'active', priority:1, icon:'◈', color:'#E1F5EE',
    desc:'AI agent with full read/write access to the HR platform. Handles drafting, scheduling, compliance monitoring, and onboarding workflows.',
    capabilities:['Draft agreements','Schedule reviews','Compliance monitoring','Onboarding automation','Discord alerts'],
    setupSteps:[
      { done:true,  text:'Connected to HR platform' },
      { done:true,  text:'Google Drive access active' },
      { done:true,  text:'Google Calendar access active' },
      { done:false, text:'Connect Discord webhook' },
      { done:false, text:'Signing platform event webhooks' },
    ],
  },
  {
    id:'notion', name:'Notion', category:'ATS / Project Tracking', status:'pending', priority:2, icon:'📋', color:'#F1EFE8',
    desc:'Lightweight applicant tracker for open roles. Notion board handles pipeline, portfolio review, and candidate notes.',
    capabilities:['Hiring pipeline','Portfolio review','Interview notes','Candidate tracking'],
    setupSteps:[
      { done:false, text:'Create Hiring Pipeline database in Notion' },
      { done:false, text:'Add columns: Applied, Screen, Portfolio Review, Interview, Offer, Hired/Passed' },
      { done:false, text:'Create role pages for open roles' },
      { done:false, text:'Add pay range field per SB 1162' },
    ],
  },
]

// ─── DOCUMENTS ────────────────────────────────────────────────────────────────
export const DOCUMENTS = [
  { id:'doc-001', name:'Revenue Share Agreement — Template', type:'template', status:'current',      location:'Signing Platform', updated:'2026-04-01' },
  { id:'doc-002', name:'IP Assignment Agreement — Template', type:'template', status:'pending-sigs', location:'Signing Platform', updated:'2026-04-01', note:'Pending signatures' },
  { id:'doc-003', name:'NDA — Studio Standard',             type:'template', status:'expiring',     location:'Signing Platform', updated:'2025-06-01', note:'Expires Jun 1, 2026' },
  { id:'doc-004', name:'Offer Letter Template — Revenue Share', type:'template', status:'current',  location:'Signing Platform', updated:'2026-03-15' },
  { id:'doc-005', name:'Employee Handbook v2.1',            type:'policy',   status:'needs-update', location:'Google Drive',     updated:'2025-11-01', note:'CA SB 553 section needed' },
  { id:'doc-006', name:'CCPA Privacy Notice — Draft',       type:'policy',   status:'draft',        location:'Google Drive',     updated:'2026-04-20' },
  { id:'doc-007', name:'Job Description Library',           type:'reference', status:'current',     location:'Google Drive',     updated:'2026-04-28' },
]
