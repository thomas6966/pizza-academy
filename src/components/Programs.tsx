import { useApp } from '../lib/ctx'

const ICONS = [
  <path key="a" d="M4 19V8l8-4 8 4v11M9 19v-6h6v6" />,
  <path key="b" d="M12 3l9 5-9 5-9-5 9-5zM7 11v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5" />,
  <path key="c" d="M12 21s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.6-7 10-7 10z" />,
  <path key="d" d="M3 12h4l3-7 4 14 3-7h4" />,
]
const SPAN = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4']
const TINT = ['text-azure bg-azure/15', 'text-mint bg-mint/15', 'text-amber bg-amber/15', 'text-azure bg-azure/15']

export function Programs() {
  const { t, openModal } = useApp()
  return (
    <section id="courses" className="bg-surface/40 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="eyebrow">{t.programs.eyebrow}</p>
        <h2 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">{t.programs.title}</h2>
        <p className="mt-4 max-w-2xl text-muted">{t.programs.sub}</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-6">
          {t.programs.items.map((p, i) => (
            <article key={p.title} className={`card group relative flex flex-col overflow-hidden p-7 transition hover:border-azure/40 ${SPAN[i]}`}>
              {i === 0 && <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cobalt/25 blur-3xl" />}
              <span className={`relative grid h-12 w-12 place-items-center rounded-2xl ${TINT[i]}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[i]}</svg>
              </span>
              <p className="relative mt-5 text-xs font-bold uppercase tracking-widest text-muted tabular-nums">{p.tag}</p>
              <h3 className="display relative mt-1 text-2xl !leading-tight sm:text-3xl">{p.title}</h3>
              <p className="relative mt-3 max-w-xl text-muted">{p.text}</p>
              <ul className={`relative mt-auto flex flex-wrap gap-2 pt-6`}>
                {p.points.map((x) => <li key={x} className="rounded-full border border-slate-500/25 px-3 py-1.5 text-xs font-semibold text-snow/90">{x}</li>)}
              </ul>
              {i === 0 && <button onClick={openModal} className="btn btn-primary relative mt-6 self-start">{t.nav.cta}</button>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
