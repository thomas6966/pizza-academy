import { useApp } from '../lib/ctx'
import { Portrait } from './Portrait'

export function Hero() {
  const { t, openModal } = useApp()
  const pills = [t.tracks.ielts, t.tracks.cefr, t.tracks.general, t.tracks.kids, t.tracks.cdi]
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-cobalt/30 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-40 h-[420px] w-[420px] rounded-full bg-amber/15 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8 [&>*]:min-w-0 lg:pb-24 lg:pt-16">
        <div className="rise">
          <p className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-azure/30 bg-azure/10 px-4 py-2 text-xs font-semibold text-blue-200 sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-mint" />
            <span className="tabular-nums">{t.hero.badge}</span>
          </p>
          <h1 className="display mt-6 text-[2.6rem] sm:text-6xl xl:text-7xl">
            {t.hero.h1a} <span className="bg-gradient-to-r from-azure via-blue-300 to-amber bg-clip-text text-transparent">{t.hero.h1b}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t.hero.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={openModal} className="btn btn-primary">{t.hero.cta1}</button>
            <a href="#results" className="btn btn-ghost">{t.hero.cta2}</a>
          </div>
          <div className="mt-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">{t.hero.pills}</p>
            <ul className="flex flex-wrap gap-2">
              {pills.map((p) => (
                <li key={p}><a href="#courses" className="inline-block rounded-full border border-slate-500/30 bg-surface px-4 py-2 text-sm font-medium transition hover:border-azure hover:text-azure">{p}</a></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pill cluster */}
        <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
          <div className="grid aspect-[5/6] grid-cols-6 grid-rows-7 gap-3 sm:gap-4">
            <Portrait src="/images/people/hero-1.jpg" icon="book" text="IELTS 8.0" alt="Student smiling with books" tone="amber" shape="pill" className="col-span-3 row-span-4"  />
            <Portrait src="/images/people/hero-2.jpg" icon="mic" text="Speaking" alt="Mentor" tone="blue" shape="squircle" className="col-span-3 row-span-3"  />
            <Portrait src="/images/people/hero-3.jpg" icon="headphones" text="Listening" alt="Student" tone="mint" shape="pill" className="col-span-3 row-span-4"  />
            <Portrait src="/images/people/hero-4.jpg" icon="pen" text="Writing" alt="Student with notebook" tone="blue" shape="pill" className="col-span-3 row-span-3"  />
          </div>
          <span aria-hidden className="absolute -left-3 top-8 h-5 w-5 rounded-full bg-amber" />
          <span aria-hidden className="absolute -right-2 bottom-24 h-4 w-4 rounded-full bg-mint" />
          <div className="float absolute -left-2 top-[42%] flex items-center gap-2.5 rounded-2xl border border-white/10 bg-surface/95 px-3 py-2 sm:px-4 sm:py-3 shadow-2xl backdrop-blur sm:-left-8">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber/15 font-display text-sm font-extrabold text-amber">★</span>
            <span className="text-xs sm:text-sm font-semibold tabular-nums">{t.hero.chipBand}</span>
          </div>
          <div className="float absolute bottom-[3%] left-[2%] flex items-center gap-2 rounded-2xl border border-white/10 bg-surface/95 px-3 py-2 sm:px-4 sm:py-3 shadow-2xl backdrop-blur sm:left-[-1rem]" style={{ animationDelay: '1.2s' }}>
            <span className="h-2.5 w-2.5 rounded-full bg-mint" />
            <span className="text-xs sm:text-sm font-semibold">{t.hero.chipPro}</span>
          </div>
          <div className="float absolute bottom-3 right-3 rounded-full bg-cobalt px-4 py-2 text-sm font-bold shadow-xl sm:right-0" style={{ animationDelay: '2.2s' }}>{t.hero.chipBranch}</div>
        </div>
      </div>
    </section>
  )
}
