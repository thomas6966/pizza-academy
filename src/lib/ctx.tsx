import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dict, LANGS, type Dict, type Lang } from './dict'

interface Ctx {
  lang: Lang
  setLang: (l: Lang) => void
  t: Dict
  modalOpen: boolean
  openModal: () => void
  closeModal: () => void
}
const AppCtx = createContext<Ctx | null>(null)

const initialLang = (): Lang => {
  try {
    const s = localStorage.getItem('pa-lang') as Lang | null
    if (s && LANGS.includes(s)) return s
  } catch { /* ignore */ }
  return 'uz'
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const [modalOpen, setModalOpen] = useState(false)
  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem('pa-lang', l) } catch { /* ignore */ }
  }, [])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const value = useMemo<Ctx>(() => ({
    lang, setLang, t: dict[lang], modalOpen,
    openModal: () => setModalOpen(true),
    closeModal: () => setModalOpen(false),
  }), [lang, setLang, modalOpen])
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

export function useApp() {
  const c = useContext(AppCtx)
  if (!c) throw new Error('useApp outside provider')
  return c
}
