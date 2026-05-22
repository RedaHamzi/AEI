import { useState } from 'react'
import { AEI_DATA } from '../../data'
import { DataTable } from '../../components/admin/DataTable'
import { AdminForm } from '../../components/admin/AdminForm'
import { Button, Field } from '../../ui'

const COLS = [
  { key: 'title_fr',     label: 'Titre (FR)' },
  { key: 'published_at', label: 'Date' },
  { key: 'images',       label: 'Image', render: (v) => v?.[0]?.url
    ? <img src={v[0].url} alt="" style={{height:36,width:60,objectFit:'cover',borderRadius:2}}/>
    : '—'
  },
]

export function AdminNews() {
  const [items, setItems] = useState([...AEI_DATA.news])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})
  const [imageUrl, setImageUrl] = useState('')

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const openNew = () => {
    setEditing('__new__')
    setForm({ slug: '', title_fr: '', title_en: '', content_fr: '', content_en: '', excerpt_fr: '', excerpt_en: '', published_at: new Date().toISOString().split('T')[0], images: [] })
    setImageUrl('')
  }

  const handleEdit = (item) => {
    setEditing(item.slug)
    setForm({ ...item })
    setImageUrl(item.images?.[0]?.url || '')
  }

  const handleDelete = (item) => { setItems((p) => p.filter((x) => x.slug !== item.slug)) }

  const handleSave = () => {
    const images = imageUrl ? [{ id: 'img1', url: imageUrl, caption_fr: '', caption_en: '', order: 1 }] : (form.images || [])
    const updated = { ...form, images }
    if (editing === '__new__') {
      const slug = (form.title_fr || 'article').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 40)
      setItems((p) => [...p, { ...updated, slug }])
    } else {
      setItems((p) => p.map((x) => x.slug === editing ? updated : x))
    }
    setEditing(null)
  }

  return (
    <div>
      <div className="admin-page-head">
        <h1 className="admin-page-title">Actualités</h1>
        <Button variant="primary" size="sm" onClick={openNew}>+ Ajouter</Button>
      </div>

      {editing !== null && (
        <AdminForm
          title={editing === '__new__' ? 'Nouvel article' : 'Modifier l'article'}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        >
          <div className="form-grid two">
            <Field label="Titre (FR)" required><input value={form.title_fr||''} onChange={(e)=>set('title_fr',e.target.value)}/></Field>
            <Field label="Titre (EN)"><input value={form.title_en||''} onChange={(e)=>set('title_en',e.target.value)}/></Field>
          </div>
          <div className="form-grid two" style={{marginTop:16}}>
            <Field label="Extrait (FR)"><textarea rows="2" value={form.excerpt_fr||''} onChange={(e)=>set('excerpt_fr',e.target.value)}/></Field>
            <Field label="Extrait (EN)"><textarea rows="2" value={form.excerpt_en||''} onChange={(e)=>set('excerpt_en',e.target.value)}/></Field>
          </div>
          <div className="form-grid" style={{marginTop:16}}>
            <Field label="Contenu (FR)"><textarea rows="4" value={form.content_fr||''} onChange={(e)=>set('content_fr',e.target.value)}/></Field>
            <Field label="Contenu (EN)"><textarea rows="4" value={form.content_en||''} onChange={(e)=>set('content_en',e.target.value)}/></Field>
          </div>
          <div className="form-grid two" style={{marginTop:16}}>
            <Field label="Date de publication">
              <input type="date" value={form.published_at||''} onChange={(e)=>set('published_at',e.target.value)}/>
            </Field>
            <Field label="URL image de couverture">
              <input value={imageUrl} onChange={(e)=>setImageUrl(e.target.value)} placeholder="https://..."/>
            </Field>
          </div>
        </AdminForm>
      )}

      <DataTable columns={COLS} rows={items} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  )
}
