import { useState } from 'react'
import { AEI_DATA } from '../../data'
import { DataTable } from '../../components/admin/DataTable'

const COLS = [
  { key: 'name',         label: 'Expéditeur' },
  { key: 'email',        label: 'Email' },
  { key: 'submitted_at', label: 'Date' },
  { key: 'read',         label: 'Lu', render: (v) => v
    ? <span style={{color:'var(--ivory-mut)'}}>Lu</span>
    : <span style={{color:'var(--gold)',fontWeight:600}}>Nouveau</span>
  },
]

export function AdminMessages() {
  const [items, setItems] = useState([...AEI_DATA.mock_messages])
  const [selected, setSelected] = useState(null)

  const handleEdit = (item) => {
    setSelected({ ...item })
    if (!item.read) {
      setItems((p) => p.map((x) => x.id === item.id ? { ...x, read: true } : x))
    }
  }

  const handleDelete = (item) => { setItems((p) => p.filter((x) => x.id !== item.id)) }

  const markRead = (id) => setItems((p) => p.map((x) => x.id === id ? { ...x, read: true } : x))

  return (
    <div>
      <div className="admin-page-head">
        <h1 className="admin-page-title">Messages</h1>
        <span style={{fontSize:12,color:'var(--ivory-mut)'}}>
          {items.filter((m)=>!m.read).length} non lu{items.filter((m)=>!m.read).length>1?'s':''}
        </span>
      </div>

      {selected && (
        <div className="admin-form-panel" style={{marginBottom:24}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'start',marginBottom:16}}>
            <h3 className="admin-form-title" style={{margin:0}}>
              Message de {selected.name}
            </h3>
            <button className="table-btn" onClick={()=>setSelected(null)}>✕ Fermer</button>
          </div>
          <div style={{display:'grid',gap:8,marginBottom:20}}>
            <p style={{margin:0,fontSize:12,color:'var(--ivory-mut)'}}>
              <b style={{color:'var(--gold)'}}>Email :</b> {selected.email}
            </p>
            <p style={{margin:0,fontSize:12,color:'var(--ivory-mut)'}}>
              <b style={{color:'var(--gold)'}}>Date :</b> {selected.submitted_at}
            </p>
          </div>
          <div style={{background:'var(--bg-3)',border:'1px solid var(--line)',padding:'16px 20px',borderRadius:'var(--radius)'}}>
            <p style={{margin:0,color:'var(--ivory)',fontSize:14,lineHeight:1.65}}>{selected.message}</p>
          </div>
          <div className="admin-form-actions">
            <button className="table-btn" onClick={()=>markRead(selected.id)}>Marquer comme lu</button>
            <a
              href={`mailto:${selected.email}`}
              className="table-btn"
              style={{borderColor:'var(--gold)',color:'var(--gold)',display:'inline-block',textDecoration:'none',padding:'5px 10px'}}
            >
              Répondre par email
            </a>
          </div>
        </div>
      )}

      <DataTable columns={COLS} rows={items} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  )
}
