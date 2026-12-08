import { useState } from 'react'
import { useApp } from '../lib/ctx'
import { BRANCHES, mapLink } from '../lib/data'
import { Portrait } from './Portrait'
import { Tabs } from './Tabs'

export function Branches() {
  const { t } = useApp()
  const [id, setId] = useState<string>(BRANCHES[0].id)
  const b = BRANCHES.find((x) => x.id === id)!
  return (
    <section id="branches" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="eyebrow">{t.branches.eyebrow}</p>
      <h2 className="display mt-3 text-4xl sm:text-5xl">{t.branches.title}</h2>
      <p className="mt-4 text-muted">{t.branches.sub}</p>

      {/* Mobile/tablet: tabs. Desktop: all three cards */}
      <div className="lg:hidden">
        <Tabs idPrefix="br" label={t.branches.eyebrow} value={id} onChange={setId} className="mt-8" items={BRANCHES.map((x) => ({ id: x.id, label: x.name }))} />
        <div id="br-panel" role="tabpanel" aria-labelledby={`br-tab-${id}`} className="mt-4"><BranchCard b={b} /></div>
      </div>
      <div className="mt-10 hidden gap-5 lg:grid lg:grid-cols-3">
        {BRANCHES.map((x) => <BranchCard key={x.id} b={x} />)}
      </div>
    </section>
  )
}

function BranchCard({ b }: { b: (typeof BRANCHES)[number] }) {
  const { t } = useApp()
  return (
    <article className="card overflow-hidden p-3">
      <div className="relative">
        <Portrait src={b.photo} alt={`Pizza Academy ${b.name}`} tone={b.id === 'atlant' ? 'blue' : b.id === 'oktabr' ? 'amber' : 'mint'} shape="card" className="aspect-video w-full" icon="building" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 font-display text-sm font-bold backdrop-blur">{b.name}</span>
      </div>
      <div className="p-4 pt-5">
        <h3 className="display text-3xl">{b.name}</h3>
        <p className="mt-1 text-sm text-muted">{t.branches.city}</p>
        <dl className="mt-4 flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-sm">
          <dt className="text-muted">{t.branches.hours}</dt>
          <dd className="font-semibold tabular-nums">{t.branches.hoursValue}</dd>
        </dl>
        <a href={`tel:${b.phone}`} className="btn btn-primary mt-4 w-full tabular-nums" aria-label={`${t.branches.call} ${b.phoneLabel}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" /></svg>
          {b.phoneLabel}
        </a>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <a href={`https://t.me/${b.tg}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-3">{t.branches.telegram}</a>
          <a href={mapLink(b.name)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-3">{t.branches.directions}</a>
        </div>
      </div>
    </article>
  )
}
