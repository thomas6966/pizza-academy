import { useEffect, useRef } from 'react'
import { useApp } from '../lib/ctx'
import { LeadForm } from './LeadForm'

export function LeadModal() {
  const { modalOpen, closeModal, t } = useApp()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (modalOpen && !d.open) { d.showModal(); document.body.style.overflow = 'hidden' }
    if (!modalOpen && d.open) d.close()
    if (!modalOpen) document.body.style.overflow = ''
  }, [modalOpen])
  return (
    <dialog ref={ref} onClose={closeModal} aria-labelledby="modal-title"
      onClick={(e) => { if (e.target === ref.current) closeModal() }}
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-[1.75rem] border border-white/10 bg-surface p-0 text-snow shadow-2xl">
      {modalOpen && (
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-4">
            <h2 id="modal-title" className="display text-2xl sm:text-3xl">{t.modal.title}</h2>
            <button onClick={closeModal} aria-label={t.form.close} className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-slate-500/30 hover:bg-white/10">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <LeadForm onDone={closeModal} />
        </div>
      )}
    </dialog>
  )
}
