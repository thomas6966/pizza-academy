import { useState } from 'react'
import { useApp } from '../lib/ctx'
import { LANGS } from '../lib/dict'
import { Logo } from './Logo'

export function Header() {
  const { t, lang, setLang, openModal } = useApp()
  const [open, setOpen] = useState(false)
  const links = [['courses', '#courses'], ['results', '#results'], ['branches', '#branches'], ['mentors', '#mentors'], ['faq', '#faq']] as const
  const Lang = (
    <div role="group" aria-label={t.nav.lang} className="flex rounded-full border border-slate-500/25 bg-white/5 p-0.5 text-xs font-bold">
      {LANGS.map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`cursor-pointer rounded-full px-2.5 py-1.5 transition ${lang === l ? 'bg-snow text-ink' : 'text-muted hover:text-snow'}`}>{l.toUpperCase()}</button>
      ))}
    </div>
  )
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px]">
        <a href="#top" aria-label="Pizza Academy"><Logo /></a>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium text-muted lg:flex">
          {links.map(([k, h]) => <a key={k} href={h} className="transition hover:text-snow">{t.nav[k]}</a>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          {Lang}
          <button onClick={openModal} className="btn btn-primary hidden !py-2.5 sm:inline-flex">{t.nav.cta}</button>
          <button className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-slate-500/25 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={t.nav.menu} onClick={() => setOpen(!open)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/5 bg-ink px-4 pb-5 pt-3 lg:hidden">
          <ul className="grid gap-1">
            {links.map(([k, h]) => <li key={k}><a href={h} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-medium hover:bg-white/5">{t.nav[k]}</a></li>)}
          </ul>
          <button onClick={() => { setOpen(false); openModal() }} className="btn btn-primary mt-3 w-full">{t.nav.cta}</button>
        </nav>
      )}
    </header>
  )
}
