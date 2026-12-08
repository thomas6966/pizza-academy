import { useState, type ReactNode } from 'react'

const BG = { blue: 'from-azure to-cobalt', amber: 'from-amber to-orange-600', mint: 'from-mint to-emerald-700' } as const
export type Tone = keyof typeof BG
const SHAPE = { pill: 'rounded-[999px]', squircle: 'rounded-[2.5rem]', card: 'rounded-[1.75rem]', circle: 'rounded-full' } as const

const ICONS = {
  book: <><path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5z" /><path d="M4 5.5v16M8 7h8M8 11h6" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3M9 21h6" /></>,
  headphones: <><path d="M4 15v-3a8 8 0 0116 0v3" /><rect x="3" y="14" width="4" height="7" rx="2" /><rect x="17" y="14" width="4" height="7" rx="2" /></>,
  pen: <><path d="M4 20l1-4L17 4l3 3L8 19z" /><path d="M14 7l3 3" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  cap: <><path d="M12 4l10 5-10 5L2 9z" /><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" /></>,
  building: <><path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" /></>,
} as const
export type IconKey = keyof typeof ICONS

interface Props { src: string; alt: string; tone?: Tone; shape?: keyof typeof SHAPE; className?: string; icon?: IconKey; text?: ReactNode }

/** Photo slot: shows the /public image if it exists, otherwise an abstract branded graphic. */
export function Portrait({ src, alt, tone = 'blue', shape = 'pill', className = '', icon = 'book', text }: Props) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-gradient-to-b ${BG[tone]} ${SHAPE[shape]} ${className}`}>
      {failed ? (
        <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center">
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <g fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth=".8">
              <circle cx="50" cy="50" r="18" /><circle cx="50" cy="50" r="30" /><circle cx="50" cy="50" r="44" /><circle cx="50" cy="50" r="60" />
            </g>
            <circle cx="82" cy="18" r="3" fill="#fff" fillOpacity=".35" /><circle cx="16" cy="80" r="2" fill="#fff" fillOpacity=".3" />
          </svg>
          <div className="relative flex flex-col items-center gap-2 text-white">
            <span className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-[1.4rem] bg-white/20 shadow-lg ring-1 ring-white/30 backdrop-blur-sm">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[icon]}</svg>
            </span>
            {text && <span className="font-display text-lg font-extrabold tracking-[-0.03em] tabular-nums drop-shadow">{text}</span>}
          </div>
        </div>
      ) : (
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  )
}
