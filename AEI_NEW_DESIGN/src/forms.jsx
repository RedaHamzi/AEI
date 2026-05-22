// =========================================================
//   AEI Awards — Apply & Contact forms (ES module)
// =========================================================
import { useState, useRef } from 'react'
import { useAppStore } from './store'
import { useT, useLang, Button, ArrowGlyph, Field, z, validate } from './ui'
import { uploadFile, submitApplication, submitContact } from './services'

// ----- Multi-file upload -----
function FileMultiUpload({ files, onChange }) {
  const t = useT()
  const inputRef = useRef(null)
  const [hot, setHot] = useState(false)

  const onPicked = async (picked) => {
    const next = []
    for (const file of picked) {
      const entry = {
        id: Math.random().toString(36).slice(2),
        file, name: file.name, size: file.size, type: file.type,
        progress: 0, status: 'uploading', preview: null, uploaded: null
      }
      if (file.type && file.type.startsWith('image/')) {
        entry.preview = URL.createObjectURL(file)
      }
      next.push(entry)
    }
    onChange([...files, ...next])
    for (const e of next) {
      uploadFile(e.file, (p) => {
        onChange((curr) => curr.map((x) => x.id === e.id ? { ...x, progress: p } : x))
      }).then((res) => {
        onChange((curr) => curr.map((x) => x.id === e.id ? { ...x, status: 'done', uploaded: res, progress: 1 } : x))
      }).catch(() => {
        onChange((curr) => curr.map((x) => x.id === e.id ? { ...x, status: 'error' } : x))
      })
    }
  }

  const onDrop = (e) => {
    e.preventDefault(); setHot(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length) onPicked([...e.dataTransfer.files])
  }

  const remove = (id) => onChange((curr) => curr.filter((x) => x.id !== id))

  const fmt = (b) => {
    if (b < 1024) return `${b} B`
    if (b < 1024*1024) return `${(b/1024).toFixed(0)} KB`
    return `${(b/1024/1024).toFixed(1)} MB`
  }

  return (
    <div>
      <label
        className={`file-drop ${hot ? 'hot' : ''}`}
        tabIndex={0}
        onDragEnter={(e) => { e.preventDefault(); setHot(true) }}
        onDragOver={(e) => { e.preventDefault(); setHot(true) }}
        onDragLeave={(e) => { e.preventDefault(); setHot(false) }}
        onDrop={onDrop}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current && inputRef.current.click() } }}
      >
        <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 3v12M7 8l5-5 5 5M5 21h14"/></svg>
        <span><b>{t('form.file.b')}</b> {t('form.file.t')}</span>
        <em>{t('form.file.e')}</em>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.zip,.jpg,.jpeg,.png"
          onChange={(e) => e.target.files && onPicked([...e.target.files])}
        />
      </label>
      {files.length > 0 && (
        <div className="file-list">
          {files.map((f) => (
            <div key={f.id} className="file-chip">
              <div className="thumb">
                {f.preview ? <img src={f.preview} alt=""/>
                  : (f.name.split('.').pop() || 'FILE').slice(0, 4).toUpperCase()}
              </div>
              <div className="meta">
                <div className="name">{f.name}</div>
                <div className="sub">
                  {fmt(f.size)} ·{' '}
                  {f.status === 'uploading'
                    ? `${t('form.file.upl')} ${(f.progress*100).toFixed(0)}%`
                    : (f.status === 'done' ? t('form.file.done') : 'ERR')}
                </div>
                {f.status === 'uploading' && (
                  <div style={{ marginTop:6, height:2, background:'var(--line)' }}>
                    <div style={{ width:`${(f.progress*100).toFixed(0)}%`, height:'100%', background:'var(--gold)', transition:'width .2s ease' }}/>
                  </div>
                )}
              </div>
              <button type="button" className="rm" aria-label="Remove" onClick={() => remove(f.id)}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 5l14 14M19 5L5 19"/></svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ----- Apply form -----
function ApplyForm({ categories }) {
  const t = useT()
  const lang = useLang()
  const [v, setV] = useState({ name:'', email:'', phone:'', company:'', category:'', message:'' })
  const [files, setFiles] = useState([])
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const set = (k, val) => setV((s) => ({ ...s, [k]: val }))
  const setFilesCb = (next) => setFiles((prev) => typeof next === 'function' ? next(prev) : next)

  const schema = {
    name:    z.string().nonempty(t('form.err.required')),
    email:   z.string().nonempty(t('form.err.required')).email(t('form.err.email')),
    phone:   z.string().optional().phone(t('form.err.phone')),
    company: z.string().optional(),
    category:z.string().nonempty(t('form.err.required')),
    message: z.string().optional()
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(schema, v)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSubmitting(true)
    try {
      const uploaded = files.filter((f) => f.status === 'done').map((f) => f.uploaded)
      const res = await submitApplication({ ...v, files: uploaded })
      if (res.ok) {
        useAppStore.getState().toast(t('toast.apply.t'), t('toast.apply.b'))
        setV({ name:'', email:'', phone:'', company:'', category:'', message:'' })
        setFiles([])
      }
    } finally { setSubmitting(false) }
  }

  return (
    <form className="form-card" id="applyFormEl" noValidate onSubmit={onSubmit}>
      <div className="form-grid two">
        <Field label={t('form.name')} required error={errors.name}>
          <input value={v.name} onChange={(e) => set('name', e.target.value)} autoComplete="name"/>
        </Field>
        <Field label={t('form.email')} required error={errors.email}>
          <input type="email" value={v.email} onChange={(e) => set('email', e.target.value)} autoComplete="email"/>
        </Field>
      </div>
      <div className="form-grid two" style={{ marginTop:22 }}>
        <Field label={t('form.phone')} error={errors.phone}>
          <input type="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel"/>
        </Field>
        <Field label={t('form.company')} error={errors.company}>
          <input value={v.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization"/>
        </Field>
      </div>
      <div className="form-grid" style={{ marginTop:22 }}>
        <Field label={t('form.cat')} required error={errors.category}>
          <select value={v.category} onChange={(e) => set('category', e.target.value)}>
            <option value="">{t('form.cat.opt0')}</option>
            {categories && categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c[`name_${lang}`]}</option>
            ))}
          </select>
        </Field>
        <Field label={t('form.msg')} error={errors.message}>
          <textarea rows="4" value={v.message} onChange={(e) => set('message', e.target.value)} placeholder={t('form.msg.ph')}/>
        </Field>
        <Field label={t('form.file')}>
          <FileMultiUpload files={files} onChange={setFilesCb}/>
        </Field>
      </div>
      <div style={{ marginTop:28, display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:16 }}>
        <p style={{ fontSize:12, color:'var(--ivory-mut)', maxWidth:'38ch', margin:0 }}>{t('form.legal')}</p>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? t('form.submitting') : t('form.submit')} <ArrowGlyph className="arrow"/>
        </Button>
      </div>
    </form>
  )
}

// ----- Contact form -----
function ContactForm() {
  const t = useT()
  const [v, setV] = useState({ name:'', email:'', phone:'', message:'' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const set = (k, val) => setV((s) => ({ ...s, [k]: val }))
  const schema = {
    name:    z.string().nonempty(t('form.err.required')),
    email:   z.string().nonempty(t('form.err.required')).email(t('form.err.email')),
    phone:   z.string().optional().phone(t('form.err.phone')),
    message: z.string().nonempty(t('form.err.required'))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(schema, v)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSubmitting(true)
    try {
      const res = await submitContact(v)
      if (res.ok) {
        useAppStore.getState().toast(t('toast.contact.t'), t('toast.contact.b'))
        setV({ name:'', email:'', phone:'', message:'' })
      }
    } finally { setSubmitting(false) }
  }

  return (
    <form className="form-card" noValidate onSubmit={onSubmit}>
      <div className="form-grid two">
        <Field label={t('form.name')} required error={errors.name}>
          <input value={v.name} onChange={(e) => set('name', e.target.value)} autoComplete="name"/>
        </Field>
        <Field label={t('form.email')} required error={errors.email}>
          <input type="email" value={v.email} onChange={(e) => set('email', e.target.value)} autoComplete="email"/>
        </Field>
      </div>
      <div className="form-grid" style={{ marginTop:22 }}>
        <Field label={t('form.phone')} error={errors.phone}>
          <input type="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel"/>
        </Field>
        <Field label={t('form.msg')} required error={errors.message}>
          <textarea rows="4" value={v.message} onChange={(e) => set('message', e.target.value)} placeholder={t('form.msg.ph')}/>
        </Field>
      </div>
      <div style={{ marginTop:28, display:'flex', justifyContent:'flex-end' }}>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? t('form.submitting') : t('form.submit.contact')} <ArrowGlyph className="arrow"/>
        </Button>
      </div>
    </form>
  )
}

// ----- Apply section -----
export function ApplySection({ categories }) {
  const t = useT()
  const steps = [
    { ic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 6h16M4 12h16M4 18h10"/></svg>,
      h: t('apply.steps.s1'), b: t('apply.steps.s1b') },
    { ic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M14 2v6h6M6 2h8l6 6v14H6z"/></svg>,
      h: t('apply.steps.s2'), b: t('apply.steps.s2b') },
    { ic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>,
      h: t('apply.steps.s3'), b: t('apply.steps.s3b') },
    { ic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 2h12l-3 8h-6z"/><path d="M9 10v4M15 10v4M7 22h10M10 22v-4h4v4"/></svg>,
      h: t('apply.steps.s4'), b: t('apply.steps.s4b') }
  ]
  return (
    <section className="section" id="apply" style={{ paddingTop:0 }}>
      <div className="container">
        <Reveal as="div" className="sec-head">
          <div>
            <span className="eyebrow">{t('apply.eyebrow')}</span>
            <h2 className="display">{t('apply.h2')}</h2>
          </div>
          <p className="lead">{t('apply.lead')}</p>
        </Reveal>
        <Reveal as="div" style={{ display:'grid', gap:24, gridTemplateColumns:'1fr', marginBottom:64 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:16 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ position:'relative', padding:'28px 24px 26px', border:'1px solid var(--line)', background:'linear-gradient(180deg, var(--bg-2), var(--bg))', borderRadius:'var(--radius)', overflow:'hidden' }}>
                <div aria-hidden="true" style={{ position:'absolute', top:14, right:18, fontFamily:'var(--serif)', fontSize:44, color:'var(--gold)', opacity:.14, lineHeight:1 }}>0{i+1}</div>
                <div style={{ width:32, height:32, color:'var(--gold)', marginBottom:20 }}>{s.ic}</div>
                <h3 style={{ margin:'0 0 8px', fontFamily:'var(--serif)', fontWeight:500, fontSize:20, color:'var(--ivory)' }}>{s.h}</h3>
                <p style={{ margin:0, fontSize:13.5, color:'var(--ivory-dim)', lineHeight:1.55 }}>{s.b}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <ApplyForm categories={categories}/>
        </Reveal>
      </div>
    </section>
  )
}

// ----- Contact section -----
export function ContactSection({ settings }) {
  const t = useT()
  const lang = useLang()
  if (!settings) return null

  return (
    <section className="section" id="contact" style={{ paddingTop:0 }}>
      <div className="container">
        <Reveal as="div" className="sec-head">
          <div>
            <span className="eyebrow">{t('contact.eyebrow')}</span>
            <h2 className="display">{t('contact.h2')}</h2>
          </div>
          <p className="lead">{t('contact.lead')}</p>
        </Reveal>
        <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:64 }} className="contact-grid">
          <Reveal>
            <h3 style={{ fontFamily:'var(--serif)', fontWeight:500, fontSize:28, margin:'0 0 8px' }}>{t('contact.info.h')}</h3>
            <p style={{ color:'var(--ivory-dim)', margin:'0 0 32px', fontSize:15, maxWidth:'38ch' }}>{t('contact.info.b')}</p>
            <dl style={{ listStyle:'none', padding:0, margin:0, display:'grid', gap:28 }}>
              <div>
                <dt style={{ fontSize:10, letterSpacing:'.28em', textTransform:'uppercase', color:'var(--gold)', marginBottom:6 }}>{t('contact.l.email')}</dt>
                <dd style={{ margin:0, fontFamily:'var(--serif)', fontSize:22 }}>
                  <a href={`mailto:${settings.contact_email}`} style={{ borderBottom:'1px solid var(--line-2)', paddingBottom:2 }}>{settings.contact_email}</a>
                </dd>
              </div>
              <div>
                <dt style={{ fontSize:10, letterSpacing:'.28em', textTransform:'uppercase', color:'var(--gold)', marginBottom:6 }}>{t('contact.l.phone')}</dt>
                <dd style={{ margin:0, fontFamily:'var(--serif)', fontSize:22 }}>{settings.phone}</dd>
              </div>
              <div>
                <dt style={{ fontSize:10, letterSpacing:'.28em', textTransform:'uppercase', color:'var(--gold)', marginBottom:6 }}>{t('contact.l.addr')}</dt>
                <dd style={{ margin:0, fontFamily:'var(--serif)', fontSize:22, whiteSpace:'pre-line' }}>{settings[`address_${lang}`]}</dd>
              </div>
              <div>
                <dt style={{ fontSize:10, letterSpacing:'.28em', textTransform:'uppercase', color:'var(--gold)', marginBottom:6 }}>{t('contact.l.hours')}</dt>
                <dd style={{ margin:0, fontFamily:'var(--serif)', fontSize:22 }}>{settings[`hours_${lang}`]}</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <ContactForm/>
          </Reveal>
        </div>
        <style>{`
          @media (min-width: 1000px) {
            .contact-grid { grid-template-columns: minmax(0,.9fr) minmax(0,1.2fr) !important; gap: 96px !important; align-items: start; }
          }
        `}</style>
      </div>
    </section>
  )
}

// Re-export Reveal for use in forms sections
export { Reveal }
