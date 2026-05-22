import { useState } from 'react'
import { AEI_DATA } from '../../data'
import { DataTable } from '../../components/admin/DataTable'
import { AdminForm } from '../../components/admin/AdminForm'
import { Button, Field } from '../../ui'

const ICONS = ['chip', 'growth', 'leaf', 'grid', 'spark', 'globe']

const COLS = [
  { key: 'name_fr',     label: 'Nom (FR)' },
  { key: 'name_en',     label: 'Nom (EN)' },
  { key: 'icon',        label: 'Icône' },
  { key: 'order',       label: 'Ordre' },
  { key: 'is_featured', label: 'Vedette', render: (v) => v ? '✓' : '—' },
]

export function AdminCategories() {
  const [items, setItems] = useState([...AEI_DATA.award_categories])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const openNew = () => {
    setEditing('__new__')
    setForm({ icon: 'chip', order: items.length + 1, is_featured: false, name_fr: '', name_en: '', description_fr: '', description_en: '' })
  }

  const handleEdit = (item) => { setEditing(item.slug); setForm({ ...item }) }

  const handleDelete = (item) => {
    setItems((p) => p.filter((x) => x.slug !== item.slug))
  }

  const handleSave = () => {
    if (editing === '__new__') {
      const slug = (form.name_fr || 'new').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
      setItems((p) => [...p, { ...form, slug }])
    } else {
      setItems((p) => p.map((x) => x.slug === editing ? { ...form } : x))
    }
    setEditing(null)
  }

  return (
    <div>
      <div className="admin-page-head">
        <h1 className="admin-page-title">Catégories</h1>
        <Button variant="primary" size="sm" onClick={openNew}>+ Ajouter</Button>
      </div>

      {editing !== null && (
        <AdminForm
          title={editing === '__new__' ? 'Nouvelle catégorie' : 'Modifier la catégorie'}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        >
          <div className="form-grid two">
            <Field label="Nom (FR)" required><input value={form.name_fr||''} onChange={(e)=>set('name_fr',e.target.value)}/></Field>
            <Field label="Nom (EN)" required><input value={form.name_en||''} onChange={(e)=>set('name_en',e.target.value)}/></Field>
          </div>
          <div className="form-grid" style={{marginTop:16}}>
            <Field label="Description (FR)"><textarea rows="2" value={form.description_fr||''} onChange={(e)=>set('description_fr',e.target.value)}/></Field>
            <Field label="Description (EN)"><textarea rows="2" value={form.description_en||''} onChange={(e)=>set('description_en',e.target.value)}/></Field>
          </div>
          <div className="form-grid two" style={{marginTop:16}}>
            <Field label="Icône">
              <select value={form.icon||'chip'} onChange={(e)=>set('icon',e.target.value)}>
                {ICONS.map((ic)=><option key={ic} value={ic}>{ic}</option>)}
              </select>
            </Field>
            <Field label="Ordre"><input type="number" value={form.order||1} onChange={(e)=>set('order',Number(e.target.value))}/></Field>
          </div>
          <div style={{marginTop:16}}>
            <label style={{display:'flex',alignItems:'center',gap:10,cursor:'pointer'}}>
              <input type="checkbox" checked={!!form.is_featured} onChange={(e)=>set('is_featured',e.target.checked)}/>
              <span style={{fontSize:13,color:'var(--ivory-dim)'}}>Catégorie en vedette</span>
            </label>
          </div>
        </AdminForm>
      )}

      <DataTable columns={COLS} rows={items} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  )
}
