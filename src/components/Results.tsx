import { useCallback, useEffect, useRef, useState } from 'react'
import { useApp } from '../lib/ctx'
import { RESULTS, type ResultItem } from '../lib/data'
import { Portrait } from './Portrait'
import { Tabs } from './Tabs'

type F = 'all' | 'ielts' | 'cefr' | 'stories'
const accent = { blue: 'text-azure', amber: 'text-amber', mint: 'text-mint' } as const

function ResultCard({ r, i }: { r: ResultItem; i: number }) {
  const { t, lang } = useApp()
  const label = r.kind === 'ielts' ? t.results.overall : r.kind === 'cefr' ? t.results.level : t.results.story
  return (
    <li style={{ animationDelay: `${i * 80}ms` }} className="card card-in flex w-[78%] shrink-0 snap-start flex-col overflow-hidden p-3 transition-transform duration-300 hover:-translate-y-1.5 sm:w-[290px]">
      <Portrait src={r.photo} alt={r.name} tone={r.color} shape="card" className="aspect-[4/3] w-full" icon={r.kind === 'ielts' ? 'star' : r.kind === 'cefr' ? 'cap' : 'chat'} />
      <div className="px-3 pb-3 pt-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">{r.kind === 'ielts' ? 'IELTS' : r.kind === 'cefr' ? 'CEFR' : label}</p>
        <p className={`font-display text-4xl font-extrabold tracking-[-0.03em] tabular-nums ${accent[r.color]}`}>{r.score}</p>
        <p className="mt-1 text-sm text-muted">{r.quote ? `“${r.quote[lang]}”` : label}</p>
        <p className="mt-2 text-sm font-semibold">{r.name}</p>
      </div>
    </li>
  )
}

export function Results() {
  const { t, openModal } = useApp()
  const [f, setF] = useState<F>('all')
  const items = RESULTS.filter((r) => {
    if (f === 'all') return true
    if (f === 'ielts') return r.kind === 'ielts' && parseFloat(r.score) >= 7
    if (f === 'cefr') return r.kind === 'cefr'
    return r.kind === 'story'
  })
  const track = useRef<HTMLUListElement>(null)
  const [pos, setPos] = useState({ prev: false, next: true, pct: 0 })
  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setPos({ prev: el.scrollLeft > 4, next: el.scrollLeft < max - 4, pct: max > 0 ? el.scrollLeft / max : 1 })
  }, [])
  useEffect(() => { track.current?.scrollTo({ left: 0 }); update() }, [f, update])
  const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * 310, behavior: 'smooth' })
  const arrow = 'grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-slate-500/30 bg-surface transition hover:border-azure hover:bg-cobalt disabled:cursor-default disabled:opacity-30 disabled:hover:border-slate-500/30 disabled:hover:bg-surface'
  return (
    <section id="results" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <p className="eyebrow">{t.results.eyebrow}</p>
      <h2 className="display mt-3 text-4xl sm:text-5xl">{t.results.title}</h2>
      <p className="mt-4 max-w-2xl text-muted">{t.results.sub}</p>
      <Tabs idPrefix="res" label={t.results.eyebrow} value={f} onChange={setF} className="mt-8"
        items={[{ id: 'all', label: t.results.f.all }, { id: 'ielts', label: t.results.f.ielts }, { id: 'cefr', label: t.results.f.cefr }, { id: 'stories', label: t.results.f.stories }]} />
      <div id="res-panel" role="tabpanel" aria-labelledby={`res-tab-${f}`} className="mt-6 grid gap-5 lg:grid-cols-[1fr_340px] [&>*]:min-w-0">
        <div className="min-w-0">
          <ul key={f} ref={track} onScroll={update} tabIndex={0} aria-label={t.results.title} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 sm:mx-0 sm:px-0">
            {items.map((r, i) => <ResultCard key={r.id} r={r} i={i} />)}
          </ul>
          <div className="mt-5 flex items-center gap-4">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
              <div className="h-full w-1/4 rounded-full bg-gradient-to-r from-azure to-amber transition-[margin] duration-200" style={{ marginLeft: `${pos.pct * 75}%` }} />
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} disabled={!pos.prev} aria-label="Previous" className={arrow}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg></button>
              <button onClick={() => go(1)} disabled={!pos.next} aria-label="Next" className={arrow}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></button>
            </div>
          </div>
        </div>
        <aside className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-cobalt to-blue-900 p-7 lg:sticky lg:top-24 lg:self-start">
          <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber/40 blur-2xl" />
          <p className="relative font-display text-5xl font-extrabold tracking-[-0.03em] tabular-nums">8.5+</p>
          <h3 className="relative mt-2 font-display text-2xl font-bold tracking-[-0.02em]">{t.results.calloutTitle}</h3>
          <p className="relative mt-3 text-sm leading-relaxed text-blue-100">{t.results.calloutText}</p>
          <ul className="relative mt-5 grid gap-2">
            {t.results.calloutPoints.map((p) => <li key={p} className="flex items-center gap-2 text-sm font-semibold"><span className="grid h-5 w-5 place-items-center rounded-full bg-mint text-[11px] text-ink">✓</span>{p}</li>)}
          </ul>
          <button onClick={openModal} className="btn relative mt-6 w-full bg-snow !text-ink hover:bg-white">{t.results.calloutCta}</button>
        </aside>
      </div>
      <p className="mt-6 text-xs text-muted">{t.results.note}</p>
    </section>
  )
}
