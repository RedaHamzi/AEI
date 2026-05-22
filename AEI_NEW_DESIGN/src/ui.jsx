// =========================================================
//   AEI Awards — UI primitives (ES module)
// =========================================================
import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { AEI_DATA } from './data'
import { useAppStore } from './store'

// ---------- i18n hooks ----------
function makeT(lang) {
  const dict = AEI_DATA.ui_strings[lang] || {}
  return (k, fb) => (dict[k] !== undefined ? dict[k] : fb !== undefined ? fb : k)
}

export function useT() {
  const lang = useAppStore((s) => s.lang)
  return useMemo(() => makeT(lang), [lang])
}

export function useLang() {
  return useAppStore((s) => s.lang)
}

export function useLocalized(record, field) {
  const lang = useLang()
  if (!record) return ''
  return record[`${field}_${lang}`] !== undefined
    ? record[`${field}_${lang}`]
    : record[`${field}_fr`]
}

// ---------- Reveal (entrance animation) ----------
export function Reveal({ children, delay = 0, as = 'div', className = '', style, ...rest }) {
  const Cmp = as
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => setShown(true))
      cleanup.r2 = r2
    })
    const cleanup = { r1, r2: 0 }
    return () => {
      cancelAnimationFrame(cleanup.r1)
      if (cleanup.r2) cancelAnimationFrame(cleanup.r2)
    }
  }, [])
  return (
    <Cmp
      className={`reveal ${shown ? 'in' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Cmp>
  )
}

// ---------- Brand mark (8-point star) ----------
export function StarMark({ className = '', size = 22 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path fill="currentColor" d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z" />
    </svg>
  )
}

export function ArrowGlyph(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

// ---------- Button ----------
export function Button({ variant = 'primary', size = 'md', children, className = '', as = 'button', ...rest }) {
  const cls = `btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`
  if (as === 'a') return <a className={cls} {...rest}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}

// ---------- Category icon ----------
export function CatIcon({ kind, className = '' }) {
  const common = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, className }
  switch (kind) {
    case 'chip':   return (<svg {...common}><rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"/></svg>)
    case 'growth': return (<svg {...common}><path d="M3 17l5-5 4 4 8-9"/><path d="M14 7h6v6"/></svg>)
    case 'leaf':   return (<svg {...common}><path d="M20 4c0 9-6 15-15 16C5 11 11 4 20 4z"/><path d="M14 10L6 18"/></svg>)
    case 'grid':   return (<svg {...common}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>)
    case 'spark':  return (<svg {...common}><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.5 5.5l4 4M14.5 14.5l4 4M18.5 5.5l-4 4M9.5 14.5l-4 4"/></svg>)
    case 'globe':  return (<svg {...common}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>)
    default:       return (<svg {...common}><circle cx="12" cy="12" r="8"/></svg>)
  }
}

// ---------- Dialog (modal) ----------
export function Dialog({ open, onClose, children, className = '', labelledBy }) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  const [mounted, setMounted] = useState(open)
  useEffect(() => {
    if (open) setMounted(true)
    else { const t = setTimeout(() => setMounted(false), 280); return () => clearTimeout(t) }
  }, [open])
  if (!mounted) return null

  return (
    <div className={`dialog-backdrop ${open ? 'open' : ''}`} onClick={onClose} role="presentation">
      <div
        className={`dialog ${className}`}
        role="dialog" aria-modal="true" aria-labelledby={labelledBy}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close" onClick={onClose} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>
        </button>
        {children}
      </div>
    </div>
  )
}

// ---------- Toast host ----------
export function ToastHost() {
  const toasts = useAppStore((s) => s.toasts)
  if (!toasts.length) return null
  return (
    <div className="toast-host" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.out ? 'out' : ''}`}>
          <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>
          <div className="body">
            <strong>{t.title}</strong>
            <span>{t.body}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

// ---------- Form Field ----------
export function Field({ label, required, error, children, className = '' }) {
  return (
    <div className={`field ${error ? 'error' : ''} ${className}`}>
      <label>
        {label} {required ? <span className="req">*</span> : null}
        {error ? <span className="err" style={{ marginLeft: 8 }}>· {error}</span> : null}
      </label>
      {children}
    </div>
  )
}

// ---------- Validator ----------
export const z = {
  string: () => ({
    _checks: [],
    nonempty(msg) { this._checks.push((v) => (v == null || String(v).trim() === '') ? msg : null); return this },
    email(msg) { this._checks.push((v) => /.+@.+\..+/.test(String(v || '')) ? null : msg); return this },
    phone(msg) {
      this._checks.push((v) => {
        const s = String(v || '').trim()
        if (!s) return null
        return /^[+0-9 ().\-]{6,}$/.test(s) ? null : msg
      })
      return this
    },
    optional() { this._optional = true; return this },
    parse(v) {
      if (this._optional && (v == null || String(v).trim() === '')) return null
      for (const c of this._checks) { const err = c(v); if (err) return err }
      return null
    }
  })
}

export function validate(schema, values) {
  const errors = {}
  for (const key of Object.keys(schema)) {
    const err = schema[key].parse(values[key])
    if (err) errors[key] = err
  }
  return errors
}
