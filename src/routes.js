// Signing and onboarding requests, answered from the shared store.
import { ApiError, read, routes, uid, write } from '../studio/index.js'

const TITLES = { 'revenue-share': 'Revenue Share Agreement', 'ip-assignment': 'IP Assignment Agreement', nda: 'Non-Disclosure Agreement', 'offer-letter': 'Offer Letter' }

function makeDoc(b) {
  const template = b.template || 'revenue-share'
  return {
    id: uid('sig'), token: uid('sign'), template, templateId: template, title: TITLES[template] ?? 'Document',
    recipientName: b.recipientName || b.name || '', recipientEmail: b.recipientEmail || b.email || '', role: b.role || '', team: b.team || '', dept: b.dept || '',
    lead: b.lead || '', startDate: b.startDate || '', revenueSharePct: b.revenueSharePct || '', status: 'pending', createdAt: new Date().toISOString(), signedAt: null, signerName: null,
  }
}
const byToken = token => read('signing').find(d => d.token === token) ?? (() => { throw new ApiError(404, 'This signing link is not in this browser') })()
const settle = (token, patch, note) => { const doc = byToken(token); write('signing', all => all.map(d => (d.id === doc.id ? { ...d, ...patch } : d)), note(doc)); return { ...doc, ...patch } }

routes({
  'GET /api/signing': () => read('signing'),
  'POST /api/signing': ({ body }) => { const doc = makeDoc(body); write('signing', all => [doc, ...all], `Sent ${doc.recipientName} the ${doc.title}`); return doc },
  'DELETE /api/signing/:id': ({ params }) => { write('signing', all => all.filter(d => d.id !== params.id), 'Deleted a signing request') },
  'GET /api/signing/token/:token': ({ params }) => byToken(params.token),
  'POST /api/signing/token/:token/sign': ({ params, body }) => {
    if (!body.signerName?.trim()) throw new ApiError(400, 'Type your name to sign')
    const doc = settle(params.token, { status: 'signed', signedAt: new Date().toISOString(), signerName: body.signerName.trim() }, d => `${body.signerName.trim()} signed the ${d.title}`)
    // A signed agreement is filed in Documents.
    const now = Date.now(), id = uid('doc')
    write('documents', lib => ({ ...lib, docs: [{ id, _id: id, title: `${doc.title}, ${doc.recipientName}`, shortName: '', game: 'Studio', department: 'Leadership', category: lib.tax.categories.find(c => c.name === 'Legal')?.name ?? lib.tax.categories[0].name, status: 'Approved', version: 1, pinned: false, link: '', ownerId: 'ceo', tags: ['signed', 'agreement'], summary: `Signed by ${doc.signerName} on ${new Date(now).toLocaleDateString('en-US')}.`, createdAt: now, updatedAt: now }, ...lib.docs] }))
    return doc
  },
  'POST /api/signing/token/:token/decline': ({ params }) => settle(params.token, { status: 'declined', declinedAt: new Date().toISOString() }, d => `${d.recipientName} declined the ${d.title}`),
  'POST /api/onboard': ({ body }) => {
    const docs = ['revenue-share', 'ip-assignment', 'nda'].map(template => makeDoc({ ...body, template }))
    write('signing', all => [...docs, ...all], `Prepared a welcome package for ${body.name}`)
    return { id: uid('onb'), token: docs[0].token, documents: docs }
  },
})
