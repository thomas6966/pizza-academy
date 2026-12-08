export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3B82F6" /><stop offset="1" stopColor="#1D4ED8" /></linearGradient></defs>
      <rect width="40" height="40" rx="12" fill="url(#lg)" />
      <path d="M8 13.5Q20 7 32 13.5" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M9.5 17.5h21L20 33.5z" fill="#fff" strokeLinejoin="round" />
      <circle cx="16" cy="21.5" r="2" fill="#1D4ED8" /><circle cx="23.5" cy="21" r="1.8" fill="#1D4ED8" /><circle cx="20" cy="27" r="1.7" fill="#1D4ED8" />
    </svg>
  )
}
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-[1.15rem] font-extrabold leading-none tracking-[-0.03em]">
        Pizza<span className="text-azure"> Academy</span>
      </span>
    </span>
  )
}
