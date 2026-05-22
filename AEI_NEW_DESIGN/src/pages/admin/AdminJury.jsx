import { useState } from 'react'
import { AEI_DATA } from '../../data'
import { DataTable } from '../../components/admin/DataTable'
import { AdminForm } from '../../components/admin/AdminForm'
import { Button, Field } from '../../ui'

const COLS = [
  { key: 'name',     label: 'Nom' },
  { key: 'title_fr', label: 'Titre (FR)' },
  { key: 'country',  label: 'Ville' },
  { key: 'order',    label: 'Ordre' },
  { key: 'photo_url', label: 'Photo', render: (v) => v
    ? <img src={v} alt="" style={{width:36,height:36,borderRadius:'50%',objectFit:'cover'}}/>
    : '—'
  },
]

export function AdminJury() {
  const [items, setItems] = useState(
    AEI_DATA.jury_members.map((m, i) => ({ ...m, id: m.name.replace(/\s/g, '_') }))
  )
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }))
  const getId = (item) => item.id || item.name.replace(/\s/g, '_')

  const openNew = () => {
    setEditing('__new__')
    setForm({ order: items.length + 1, name: '', title_fr: '', title_en: '', bio_fr: '', bio_en: '', country: '', photo_url: '' })
  }

  const handleEdit = (item) => { setEditing(getId(item)); setForm({ ...item }) }

  const handleDelete = (item) => {
    setItems((p) => p.filter((x) => getId(x) !== getId(item)))
  }

  const handleSave = () => {
    if (editing === '__new__') {
      const id = (form.name || 'new').replace(/\s/g, '_')
      setItems((p) => [...p, { ...form, id }])
    } else {
      setItems((p) => p.map((x) => getId(x) === editing ? { ...form } : x))
    }
    setEditing(null)
  }

  return (
    <div>
      <div className="admin-page-head">
        <h1 className="admin-page-title">Jury</h1>
        <Button variant="primary" size="sm" onClick={openNew}>+ Ajouter</Button>
      </div>

      {editing !== null && (
        <AdminForm
          title={editing === '__new__' ? 'Nouveau membre' : 'Modifier le membre'}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        >
          <div className="form-grid two">
            <Field label="Nom complet" required><input value={form.name||''} onChange={(e)=>set('name',e.target.value)}/></Field>
            <Field label="Ville / Pays"><input value={form.country||''} onChange={(e)=>set('country',e.target.value)}/></Field>
          </div>
          <div className="form-grid two" style={{marginTop:16}}>
            <Field label="Titre (FR)"><input value={form.title_fr||''} onChange={(e)=>set('title_fr',e.target.value)}/></Field>
            <Field label="Titre (EN)"><input value={form.title_en||''} onChange={(e)=>set('title_en',e.target.value)}/></Field>
          </div>
          <div className="form-grid" style={{marginTop:16}}>
            <Field label="Bio (FR)"><textarea rows="2" value={form.bio_fr||''} onChange={(e)=>set('bio_fr',e.target.value)}/></Field>
            <Field label="Bio (EN)"><textarea rows="2" value={form.bio_en||''} onChange={(e)=>set('bio_en',e.target.value)}/></Field>
          </div>
          <div className="form-grid two" style={{marginTop:16}}>
            <Field label="URL photo"><input value={form.photo_url||''} onChange={(e)=>set('photo_url',e.target.value)} placeholder="https://..."/></Field>
            <Field label="Ordre"><input type="number" value={form.order||1} onChange={(e)=>set('order',Number(e.target.value))}/></Field>
          </div>
        </AdminForm>
      )}

      <DataTable columns={COLS} rows={items} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  )
}
