import { useId, useState, type FormEvent } from 'react'
import { useApp } from '../lib/ctx'
import { BRANCHES, submitLead, TELEGRAM_USER } from '../lib/data'

const fmtPhone = (raw: string) => {
  let d = raw.replace(/\D/g, '')
  if (d.startsWith('998')) d = d.slice(3)
  d = d.slice(0, 9)
  const p = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean)
  return d.length || raw.includes('+') ? '+998' + (p.length ? ' ' + p.join(' ') : ' ') : ''
}
type Errs = Partial<Record<'name' | 'phone' | 'branch' | 'program', string>>

function Field({ uid, k, label, err, children }: { uid: string; k: string; label: string; err?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`${uid}-${k}`} className="mb-1.5 block text-sm font-semibold">{label}</label>
      {children}
      <p id={`${uid}-${k}-err`} role={err ? 'alert' : undefined} className="mt-1.5 min-h-[1.1rem] text-xs font-medium text-red-400">{err}</p>
    </div>
  )
}

export function LeadForm({ onDone }: { onDone?: () => void }) {
  const { t } = useApp()
  const uid = useId()
  const [v, setV] = useState({ name: '', phone: '+998 ', branch: '', program: '' })
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const validate = (x = v): Errs => {
    const e: Errs = {}
    if (x.name.trim().replace(/[^\p{L}]/gu, '').length < 2) e.name = t.form.errName
    if (x.phone.replace(/\D/g, '').length !== 12) e.phone = t.form.errPhone
    if (!x.branch) e.branch = t.form.errBranch
    if (!x.program) e.program = t.form.errProgram
    return e
  }
  const errs = validate()
  const show = (k: keyof Errs) => (touched[k] ? errs[k] : undefined)
  const set = (k: keyof typeof v, val: string) => setV((o) => ({ ...o, [k]: val }))
  const blur = (k: string) => setTouched((o) => ({ ...o, [k]: true }))

  const branchName = BRANCHES.find((b) => b.id === v.branch)?.name ?? ''
  const programName = t.programOpts[v.program as keyof typeof t.programOpts] ?? ''
  const message = t.form.msg(v.name.trim(), v.phone, branchName, programName)
  const tgUrl = `https://t.me/${TELEGRAM_USER}?text=${encodeURIComponent(message)}`

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, phone: true, branch: true, program: true })
    const er = validate()
    if (Object.keys(er).length) {
      const first = ['name', 'phone', 'branch', 'program'].find((k) => er[k as keyof Errs])
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    setBusy(true)
    await submitLead({ name: v.name.trim(), phone: v.phone, branch: branchName, program: programName })
    setBusy(false); setSent(true)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* ignore */ }
  }

  if (sent) {
    return (
      <div role="status" aria-live="polite" className="text-left">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-mint/15 text-2xl text-mint">✓</span>
        <h3 className="display mt-4 text-2xl">{t.form.okTitle}</h3>
        <p className="mt-2 text-muted">{t.form.okText}</p>
        <ol className="mt-5 grid gap-3">
          {t.form.steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3 text-sm"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cobalt text-xs font-bold tabular-nums">{i + 1}</span>{s}</li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={tgUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{t.form.tgOpen}</a>
          <button type="button" onClick={copy} className="btn btn-ghost">{copied ? t.form.copied : t.form.tgCopy}</button>
        </div>
        <button type="button" onClick={() => { setSent(false); setTouched({}); setV({ name: '', phone: '+998 ', branch: '', program: '' }) }} className="mt-4 cursor-pointer text-sm font-semibold text-azure underline-offset-4 hover:underline">{t.form.another}</button>
        {onDone && <button type="button" onClick={onDone} className="ml-5 mt-4 cursor-pointer text-sm font-semibold text-muted underline-offset-4 hover:underline">{t.form.close}</button>}
      </div>
    )
  }

  const aria = (k: keyof Errs) => ({ id: `${uid}-${k}`, 'aria-invalid': !!show(k), 'aria-describedby': `${uid}-${k}-err`, onBlur: () => blur(k) })

  return (
    <form onSubmit={submit} noValidate className="grid gap-1">
      <Field uid={uid} k="name" label={t.form.name} err={show('name')}>
        <input {...aria('name')} className="input" autoComplete="name" placeholder={t.form.namePh} value={v.name} onChange={(e) => set('name', e.target.value)} />
      </Field>
      <Field uid={uid} k="phone" label={t.form.phone} err={show('phone')}>
        <input {...aria('phone')} className="input tabular-nums" type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={v.phone} onChange={(e) => set('phone', fmtPhone(e.target.value))} />
      </Field>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Field uid={uid} k="branch" label={t.form.branch} err={show('branch')}>
          <select {...aria('branch')} className="input" value={v.branch} onChange={(e) => set('branch', e.target.value)}>
            <option value="">{t.form.choose}</option>
            {BRANCHES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </Field>
        <Field uid={uid} k="program" label={t.form.program} err={show('program')}>
          <select {...aria('program')} className="input" value={v.program} onChange={(e) => set('program', e.target.value)}>
            <option value="">{t.form.choose}</option>
            {Object.entries(t.programOpts).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        </Field>
      </div>
      <button type="submit" disabled={busy} className="btn btn-primary mt-2 w-full disabled:opacity-60">{busy ? t.form.sending : t.form.submit}</button>
      <p className="mt-3 text-xs text-muted">{t.form.consent}</p>
    </form>
  )
}
