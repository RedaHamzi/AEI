import { useState } from 'react'
import { AEI_DATA } from '../../data'
import { DataTable } from '../../components/admin/DataTable'
import { StatusBadge } from '../../components/admin/StatusBadge'
import { Field } from '../../ui'

const STATUSES = ['pending', 'reviewed', 'accepted', 'rejected']

const COLS = [
  { key: 'name',         label: 'Candidat' },
  { key: 'company',      label: 'Organisation' },
  { key: 'category',     label: 'Catégorie' },
  { key: 'submitted_at', label: 'Date' },
  { key: 'status',       label: 'Statut', render: (v) => <StatusBadge status={v}/> },
]

export function AdminApplications() {
  const [items, setItems] = useState([...AEI_DATA.mock_applications])
  const [selected, setSelected] = useState(null)

  const handleEdit = (item) => setSelected({ ...item })
  const handleDelete = (item) => { setItems((p) => p.filter((x) => x.id !== item.id)) }

  const handleSave = () => {
    setItems((p) => p.map((x) => x.id === selected.id ? { ...selected } : x))
    setSelected(null)
  }

  return (
    <div>
      <div className="admin-page-head">
        <h1 className="admin-page-title">Candidatures</h1>
        <span style={{fontSize:12,color:'var(--ivory-mut)'}}>{items.length} dossier{items.length>1?'s':''}</span>
      </div>

      {selected && (
        <div className="admin-form-panel" style={{marginBottom:24}}>
          <h3 className="admin-form-title">Dossier — {selected.name}</h3>
          <div style={{display:'grid',gap:16,gridTemplateColumns:'1fr 1fr',marginBottom:16}}>
            <div>
              <p style={{fontSize:11,letterSpacing:'.2em',textTransform:'uppercase',color:'var(--gold)',margin:'0 0 4px'}}>Organisation</p>
              <p style={{margin:0,color:'var(--ivory)'}}>{selected.company}</p>
            </div>
            <div>
              <p style={{fontSize:11,letterSpacing:'.2em',textTransform:'uppercase',color:'var(--gold)',margin:'0 0 4px'}}>Catégorie</p>
              <p style={{margin:0,color:'var(--ivory)'}}>{selected.category}</p>
            </div>
            <div>
              <p style={{fontSize:11,letterSpacing:'.2em',textTransform:'uppercase',color:'var(--gold)',margin:'0 0 4px'}}>Email</p>
              <p style={{margin:0,color:'var(--ivory)'}}>{selected.email}</p>
            </div>
            <div>
              <p style={{fontSize:11,letterSpacing:'.2em',textTransform:'uppercase',color:'var(--gold)',margin:'0 0 4px'}}>Date de soumission</p>
              <p style={{margin:0,color:'var(--ivory)'}}>{selected.submitted_at}</p>
            </div>
          </div>
          {selected.message && (
            <div style={{marginBottom:16}}>
              <p style={{fontSize:11,letterSpacing:'.2em',textTransform:'uppercase',color:'var(--gold)',margin:'0 0 4px'}}>Message</p>
              <p style={{margin:0,color:'var(--ivory-dim)',fontSize:14,lineHeight:1.6}}>{selected.message}</p>
            </div>
          )}
          <div style={{display:'grid',gap:16,gridTemplateColumns:'1fr 1fr'}}>
            <Field label="Statut">
              <select value={selected.status} onChange={(e)=>setSelected((s)=>({...s,status:e.target.value}))}>
                {STATUSES.map((s)=><option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Notes admin" style={{marginTop:16}}>
            <textarea rows="3" value={selected.admin_notes||''} onChange={(e)=>setSelected((s)=>({...s,admin_notes:e.target.value}))} placeholder="Commentaires internes..."/>
          </Field>
          <div className="admin-form-actions">
            <button type="button" className="table-btn" onClick={()=>setSelected(null)}>Annuler</button>
            <button type="button" className="table-btn" style={{borderColor:'var(--gold)',color:'var(--gold)'}} onClick={handleSave}>Enregistrer</button>
          </div>
        </div>
      )}

      <DataTable columns={COLS} rows={items} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  )
}
