import { useState } from 'react'

const PAGE_SIZE = 10

export function DataTable({ columns, rows, onEdit, onDelete }) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(0)

  const handleSort = (key) => {
    if (sortKey === key) setSortDir((d) => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
    setPage(0)
  }

  let sorted = [...rows]
  if (sortKey) {
    sorted.sort((a, b) => {
      const av = a[sortKey] ?? ''
      const bv = b[sortKey] ?? ''
      const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true })
      return sortDir === 'asc' ? cmp : -cmp
    })
  }

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE)
  const paged = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  const handleDelete = (row) => {
    if (!window.confirm('Supprimer cette entrée ?')) return
    onDelete && onDelete(row)
  }

  return (
    <div className="data-table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} onClick={() => handleSort(col.key)} title="Trier">
                {col.label}
                {sortKey === col.key ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
              </th>
            ))}
            {(onEdit || onDelete) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {paged.length === 0 && (
            <tr><td colSpan={columns.length + 1} style={{ textAlign:'center', padding:32, color:'var(--ivory-mut)' }}>Aucune entrée</td></tr>
          )}
          {paged.map((row, i) => (
            <tr key={row.id || row.slug || i}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '—')}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td>
                  <div className="table-actions">
                    {onEdit && <button className="table-btn" onClick={() => onEdit(row)}>Modifier</button>}
                    {onDelete && <button className="table-btn danger" onClick={() => handleDelete(row)}>Supprimer</button>}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {totalPages > 1 && (
        <div className="table-pagination">
          <span>{sorted.length} entrée{sorted.length > 1 ? 's' : ''}</span>
          <button onClick={() => setPage((p) => Math.max(0, p-1))} disabled={page === 0}>←</button>
          <span>{page + 1} / {totalPages}</span>
          <button onClick={() => setPage((p) => Math.min(totalPages-1, p+1))} disabled={page >= totalPages-1}>→</button>
        </div>
      )}
    </div>
  )
}
