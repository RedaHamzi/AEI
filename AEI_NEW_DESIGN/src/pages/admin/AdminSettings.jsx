import { useState } from 'react'
import { AEI_DATA } from '../../data'

const toEntries = (obj) =>
  Object.entries(obj).filter(([, v]) => typeof v === 'string' || typeof v === 'number')

export function AdminSettings() {
  const [entries, setEntries] = useState(toEntries(AEI_DATA.site_settings))
  const [editing, setEditing] = useState(null)
  const [editVal, setEditVal] = useState('')

  const startEdit = (key, val) => { setEditing(key); setEditVal(String(val)) }
  const saveEdit = () => {
    setEntries((p) => p.map(([k, v]) => k === editing ? [k, editVal] : [k, v]))
    setEditing(null)
  }
  const cancelEdit = () => setEditing(null)

  return (
    <div>
      <div className="admin-page-head">
        <h1 className="admin-page-title">Paramètres</h1>
      </div>
      <p style={{color:'var(--ivory-mut)',fontSize:14,marginBottom:24}}>
        Paramètres du site. Les modifications sont locales (non persistées sans backend).
      </p>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Clé</th>
              <th>Valeur</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(([key, val]) => (
              <tr key={key}>
                <td style={{color:'var(--gold)',fontSize:12,letterSpacing:'.1em',fontFamily:'monospace',whiteSpace:'nowrap'}}>{key}</td>
                <td>
                  {editing === key
                    ? (
                      <div style={{display:'flex',gap:8,alignItems:'center'}}>
                        <input
                          value={editVal}
                          onChange={(e)=>setEditVal(e.target.value)}
                          style={{background:'transparent',border:'0',borderBottom:'1px solid var(--gold)',color:'var(--ivory)',font:'400 14px/1.5 var(--sans)',padding:'4px 0',flex:1}}
                          autoFocus
                          onKeyDown={(e)=>{ if(e.key==='Enter') saveEdit(); if(e.key==='Escape') cancelEdit() }}
                        />
                        <button className="table-btn" onClick={saveEdit} style={{borderColor:'var(--gold)',color:'var(--gold)'}}>✓</button>
                        <button className="table-btn" onClick={cancelEdit}>✕</button>
                      </div>
                    )
                    : <span style={{fontSize:13,color:'var(--ivory-dim)'}}>{String(val)}</span>
                  }
                </td>
                <td>
                  {editing !== key && (
                    <button className="table-btn" onClick={()=>startEdit(key, val)}>Modifier</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
