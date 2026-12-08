import { useRef, type KeyboardEvent } from 'react'

interface Props<T extends string> { items: { id: T; label: string }[]; value: T; onChange: (v: T) => void; label: string; idPrefix: string; className?: string }
export function Tabs<T extends string>({ items, value, onChange, label, idPrefix, className = '' }: Props<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    let n = i
    if (e.key === 'ArrowRight') n = (i + 1) % items.length
    else if (e.key === 'ArrowLeft') n = (i - 1 + items.length) % items.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = items.length - 1
    else return
    e.preventDefault(); onChange(items[n].id); refs.current[n]?.focus()
  }
  return (
    <div role="tablist" aria-label={label} className={`flex max-w-full gap-2 overflow-x-auto pb-1 ${className}`}>
      {items.map((it, i) => {
        const on = it.id === value
        return (
          <button key={it.id} ref={(el) => { refs.current[i] = el }} role="tab" id={`${idPrefix}-tab-${it.id}`} aria-selected={on} aria-controls={`${idPrefix}-panel`} tabIndex={on ? 0 : -1}
            onClick={() => onChange(it.id)} onKeyDown={(e) => onKey(e, i)}
            className={`shrink-0 cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition ${on ? 'border-cobalt bg-cobalt text-white' : 'border-slate-500/30 text-muted hover:text-snow hover:border-slate-400/60'}`}>
            {it.label}
          </button>
        )
      })}
    </div>
  )
}
