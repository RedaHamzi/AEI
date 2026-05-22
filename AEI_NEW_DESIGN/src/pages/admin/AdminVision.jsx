import { useState } from 'react'
import { AEI_DATA } from '../../data'
import { Field, Button } from '../../ui'
import { useAppStore } from '../../store'

export function AdminVision() {
  const [form, setForm] = useState({ ...AEI_DATA.vision_content })
  const [saved, setSaved] = useState(false)

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSave = () => {
    // In production this would persist to Supabase
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
    useAppStore.getState().toast('Vision mise à jour', 'Modifications enregistrées localement.')
  }

  return (
    <div>
      <div className="admin-page-head">
        <h1 className="admin-page-title">Vision</h1>
        <Button variant="primary" size="sm" onClick={handleSave}>
          {saved ? '✓ Enregistré' : 'Enregistrer'}
        </Button>
      </div>

      <div className="admin-form-panel">
        <div className="form-grid two">
          <Field label="Titre (FR)">
            <input value={form.title_fr||''} onChange={(e)=>set('title_fr',e.target.value)}/>
          </Field>
          <Field label="Titre (EN)">
            <input value={form.title_en||''} onChange={(e)=>set('title_en',e.target.value)}/>
          </Field>
        </div>
        <div className="form-grid" style={{marginTop:16}}>
          <Field label="Contenu (FR)">
            <textarea rows="3" value={form.content_fr||''} onChange={(e)=>set('content_fr',e.target.value)}/>
          </Field>
          <Field label="Contenu (EN)">
            <textarea rows="3" value={form.content_en||''} onChange={(e)=>set('content_en',e.target.value)}/>
          </Field>
        </div>
        <div className="form-grid" style={{marginTop:16}}>
          <Field label="URL image">
            <input value={form.image_url||''} onChange={(e)=>set('image_url',e.target.value)} placeholder="https://..."/>
          </Field>
        </div>
        {form.image_url && (
          <div style={{marginTop:16}}>
            <img src={form.image_url} alt="" style={{maxHeight:200,maxWidth:'100%',objectFit:'cover',border:'1px solid var(--line)',borderRadius:'var(--radius)'}}/>
          </div>
        )}

        <h3 style={{fontFamily:'var(--serif)',fontWeight:500,fontSize:18,color:'var(--ivory)',margin:'32px 0 16px'}}>Citation</h3>
        <div className="form-grid two">
          <Field label="Citation (FR)">
            <textarea rows="2" value={form.quote_fr||''} onChange={(e)=>set('quote_fr',e.target.value)}/>
          </Field>
          <Field label="Citation (EN)">
            <textarea rows="2" value={form.quote_en||''} onChange={(e)=>set('quote_en',e.target.value)}/>
          </Field>
        </div>
        <div className="form-grid two" style={{marginTop:16}}>
          <Field label="Source (FR)">
            <input value={form.quote_cite_fr||''} onChange={(e)=>set('quote_cite_fr',e.target.value)}/>
          </Field>
          <Field label="Source (EN)">
            <input value={form.quote_cite_en||''} onChange={(e)=>set('quote_cite_en',e.target.value)}/>
          </Field>
        </div>
      </div>
    </div>
  )
}
