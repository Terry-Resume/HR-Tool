import { useEffect, useState } from 'react'
import { apiFetch, useCollection } from '../../studio/react.jsx'
import { STUDIO, gameName } from '../../studio/index.js'
import { Button } from '../components/UI.jsx'
import styles from './Pages.module.css'

export const signUrl = token => `${window.location.href.split('#')[0]}#/sign/${token}`

const TERMS = {
  'revenue-share': d => [`The Contributor receives ${d.revenueSharePct || '2'}% of net revenue from ${gameName(d.team || 'studio')}, paid quarterly.`, 'Net revenue is gross receipts less store fees, refunds, taxes and recouped costs.', 'Either side may end this agreement with 30 days written notice. Earned share continues for shipped work.'],
  'ip-assignment': () => ['The Contributor hereby assigns to the Studio all rights in work created for the Studio.', 'The Contributor may show released work in a portfolio.', 'Work made before joining, or outside the Studio, stays with the Contributor.'],
  nda: () => ['The Contributor keeps unreleased games, plans and finances confidential.', 'This does not cover public information or anything the law requires to be disclosed.', 'Nothing here limits the right to report unlawful conduct.'],
  'offer-letter': d => [`The Studio offers ${d.recipientName} the role of ${d.role}.`, `The start date is ${d.startDate || 'to be agreed'}.`, 'The offer depends on signed IP and confidentiality agreements.'],
}

export default function Sign({ token }) {
  const [docs] = useCollection('signing')
  const doc = docs.find(d => d.token === token)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  useEffect(() => { document.title = doc ? `Sign: ${doc.title}` : 'Signing link not found' }, [doc])
  const send = async action => {
    const res = await apiFetch(`/api/signing/token/${token}/${action}`, { method: 'POST', body: JSON.stringify({ signerName: name }) })
    setError(res.ok ? '' : (await res.json()).error)
  }
  if (!doc) return <div className={styles.signPage}><h1>Signing link not found</h1><p>Signing links in this demo only work in the browser that made them.</p><a href="#/signing">Back to signing</a></div>
  return (
    <article className={styles.signPage}>
      <p>{STUDIO.name}, a fictional studio</p>
      <h1>{doc.title}</h1>
      <p>Between {STUDIO.name} and <strong>{doc.recipientName}</strong>{doc.role && `, ${doc.role}`}.</p>
      <ol>{(TERMS[doc.template] ?? TERMS.nda)(doc).map(t => <li key={t}>{t}</li>)}</ol>
      <p>Sample wording for a demo. It is not a real contract.</p>
      {doc.status === 'pending' ? (
        <form onSubmit={e => { e.preventDefault(); send('sign') }}>
          <label htmlFor="signer">Type your full name to sign</label>
          <input id="signer" value={name} onChange={e => setName(e.target.value)} placeholder={doc.recipientName} />
          {error && <p role="alert">{error}</p>}
          <div><Button variant="primary">Sign document</Button> <Button type="button" onClick={e => { e?.preventDefault?.(); send('decline') }}>Decline</Button></div>
        </form>
      ) : <p className={styles.signDone}>{doc.status === 'signed' ? `Signed by ${doc.signerName} on ${new Date(doc.signedAt).toLocaleDateString('en-US')}. A copy is in Documents.` : 'This document was declined.'}</p>}
      <a href="#/signing">Back to signing</a>
    </article>
  )
}
