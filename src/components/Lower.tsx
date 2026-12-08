import { useState } from 'react'
import { useApp } from '../lib/ctx'
import { BRANCHES, INSTAGRAM_URL, MENTORS, TELEGRAM_USER } from '../lib/data'
import { LeadForm } from './LeadForm'
import { Logo } from './Logo'
import { Portrait } from './Portrait'

export function LeadSection() {
  const { t } = useApp()
  return (
    <section id="trial" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="card relative grid gap-10 overflow-hidden p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
        <div aria-hidden className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-cobalt/30 blur-[100px]" />
        <div className="relative">
          <p className="eyebrow">{t.form.eyebrow}</p>
          <h2 className="display mt-3 text-3xl sm:text-4xl lg:text-5xl">{t.form.title}</h2>
          <p className="mt-4 text-muted">{t.form.sub}</p>
          <ol className="mt-8 grid gap-4">
            {t.form.steps.map((s, i) => <li key={s} className="flex items-center gap-3 font-medium"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-azure/40 bg-azure/10 text-sm font-bold text-azure tabular-nums">{i + 1}</span>{s}</li>)}
          </ol>
        </div>
        <div className="relative rounded-3xl bg-ink/60 p-5 sm:p-7"><LeadForm /></div>
      </div>
    </section>
  )
}

export function Mentors() {
  const { t } = useApp()
  return (
    <section id="mentors" className="bg-surface/40 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="eyebrow">{t.mentors.eyebrow}</p>
        <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">{t.mentors.title}</h2>
        <p className="mt-4 max-w-2xl text-muted">{t.mentors.sub}</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {MENTORS.map((m, i) => (
            <li key={m.name} className="text-center">
              <Portrait src={m.photo} alt={m.name} tone={m.color} shape={i % 2 ? 'squircle' : 'pill'} className="aspect-[4/5] w-full" icon={(["mic","headphones","chat","book"] as const)[i]} text={`0${i+1}`} />
              <p className="mt-4 font-display text-lg font-bold tracking-[-0.02em]">{m.name}</p>
              <p className="mt-0.5 text-sm text-muted tabular-nums">{t.mentors.roles[i]}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs text-muted">{t.mentors.note}</p>
      </div>
    </section>
  )
}

export function Faq() {
  const { t } = useApp()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="eyebrow">{t.faq.eyebrow}</p>
      <h2 className="display mt-3 text-4xl sm:text-5xl">{t.faq.title}</h2>
      <div className="mt-8 grid gap-3">
        {t.faq.items.map((it, i) => {
          const on = open === i
          return (
            <div key={it.q} className="card overflow-hidden !rounded-2xl">
              <h3>
                <button id={`faq-b-${i}`} aria-expanded={on} aria-controls={`faq-p-${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold hover:bg-white/[.03]">
                  {it.q}
                  <span aria-hidden className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 transition-transform ${on ? 'rotate-45' : ''}`}>+</span>
                </button>
              </h3>
              <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} hidden={!on} className="px-5 pb-5 text-muted">{it.a}</div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function Footer() {
  const { t, openModal } = useApp()
  return (
    <footer className="border-t border-white/5 bg-surface/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">{t.footer.tag}</p>
          <button onClick={openModal} className="btn btn-primary mt-5">{t.nav.cta}</button>
        </div>
        <ul className="grid content-start gap-2.5 text-sm">
          {BRANCHES.map((b) => <li key={b.id}><a href={`tel:${b.phone}`} className="text-muted transition hover:text-snow"><span className="font-semibold text-snow">{b.name}</span> · <span className="tabular-nums">{b.phoneLabel}</span></a></li>)}
        </ul>
        <div>
          <p className="text-sm font-semibold">{t.footer.follow}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            <a className="btn btn-ghost !py-2" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="btn btn-ghost !py-2" href={`https://t.me/${TELEGRAM_USER}`} target="_blank" rel="noopener noreferrer">Telegram</a>
          </div>
        </div>
      </div>
      <p className="border-t border-white/5 py-5 text-center text-xs text-muted">© {new Date().getFullYear()} Pizza Academy · @pizza_academy_lc · {t.footer.rights}</p>
    </footer>
  )
}
