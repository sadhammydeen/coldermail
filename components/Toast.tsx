'use client'
import { useEffect, useRef } from 'react'

export type ToastType = 'success'|'error'|'info'

export interface ToastMessage { id: number; msg: string; type: ToastType }

interface Props { toasts: ToastMessage[]; removeToast: (id: number) => void }

export default function ToastContainer({ toasts, removeToast }: Props) {
  return (
    <div className="toast-container">
      {toasts.map(t => <Toast key={t.id} toast={t} onRemove={removeToast} />)}
    </div>
  )
}

function Toast({ toast, onRemove }: { toast: ToastMessage; onRemove: (id: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')))
    const t = setTimeout(() => { el.classList.remove('show'); setTimeout(() => onRemove(toast.id), 350) }, 3000)
    return () => clearTimeout(t)
  }, [toast.id, onRemove])
  const dot = toast.type === 'success' ? 'var(--chartreuse)' : toast.type === 'error' ? 'var(--red)' : 'var(--orange)'
  return (
    <div ref={ref} className={`toast${toast.type === 'success' ? ' toast-success' : ''}`}>
      <div className="toast-dot" style={{ background: dot }} />
      <span>{toast.msg}</span>
    </div>
  )
}
