import { useState } from 'react'
import { AEI_DATA } from '../../data'
import { DataTable } from '../../components/admin/DataTable'
import { AdminForm } from '../../components/admin/AdminForm'
import { Button, Field } from '../../ui'

const COLS = [
  { key: 'name',       label: 'Nom' },
  { key: 'type',       label: 'Type' },
  { key: 'tier',       label: 'Niveau', render: (v) => v || '—' },
  { key: 'order',      label: 'Ordre' },
  { key: 'is_active',  label: 'Actif', render: (v) => v ? '✓' : '✗' },
]

export function AdminPartners() {
  const [items, setItems] = useState(
    AEI_DATA.partners.map((p, i) => ({ ...p, id: p.name.replace(/\s·\s/g, '_').replace(/\s/g, '_') }))
  )
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }))
  const getId = (item) => item.id || item.name.replace(/\s/g, '_')

  const openNew = () => {
    setEditing('__new__')
    setForm({ type: 'partner', tier: 'official', order: 1, is_active: true, name: '', logo_url: '', website_url: '#' })
  }

  const handleEdit = (item) => { setEditing(getId(item)); setForm({ ...item }) }
  const handleDelete = (item) => { setItems((p) => p.filter((x) => getId(x) !== getId(item))) }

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
        <h1 className="admin-page-title">Partenaires</h1>
        <Button variant="primary" size="sm" onClick={openNew}>+ Ajouter</Button>
      </div>

      {editing !== null && (
        <AdminForm
          title={editing === '__new__' ? 'Nouveau partenaire' : 'Modifier le partenaire'}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        >
          <div className="form-grid two">
            <Field label="Nom" required><input value={form.name||''} onChange={(e)=>set('name',e.target.value)}/></Field>
            <Field label="Site web"><input value={form.website_url||''} onChange={(e)=>set('website_url',e.target.value)} placeholder="https://..."/></Field>
          </div>
          <div className="form-grid" style={{marginTop:16}}>
            <Field label="URL logo"><input value={form.logo_url||''} onChange={(e)=>set('logo_url',e.target.value)} placeholder="https://... ou data:image/svg+xml,..."/></Field>
          </div>
          <div className="form-grid two" style={{marginTop:16}}>
            <Field label="Type">
              <select value={form.type||'partner'} onChange={(e)=>set('type',e.target.value)}>
                <option value="partner">Partenaire</option>
                <option value="sponsor">Sponsor</option>
              </select>
            </Field>
            <Field label="Niveau">
              <select value={form.tier||'official'} onChange={(e)=>set('tier',e.target.value)}>
                <option value="official">Officiel</option>
                <option value="media">Média</option>
                <option value="">—</option>
              </select>
            </Field>
          </div>
          <div className="form-grid two" style={{marginTop:16}}>
            <Field label="Ordre"><input type="number" value={form.order||1} onChange={(e)=>set('order',Number(e.target.value))}/></Field>
            <div style={{paddingTop:24}}>
              <label style={{display:'flex',alignItems:'center',gap:10,cursor:'pointer'}}>
                <input type="checkbox" checked={!!form.is_active} onChange={(e)=>set('is_active',e.target.checked)}/>
                <span style={{fontSize:13,color:'var(--ivory-dim)'}}>Actif</span>
              </label>
            </div>
          </div>
        </AdminForm>
      )}

      <DataTable columns={COLS} rows={items} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  )
}
