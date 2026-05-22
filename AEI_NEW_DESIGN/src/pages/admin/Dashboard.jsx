import { AEI_DATA } from '../../data'
import { StatusBadge } from '../../components/admin/StatusBadge'

const CARDS = [
  { label: 'Catégories',   value: AEI_DATA.award_categories.length },
  { label: 'Jury',         value: AEI_DATA.jury_members.length },
  { label: 'Partenaires',  value: AEI_DATA.partners.length },
  { label: 'Actualités',   value: AEI_DATA.news.length },
  { label: 'Candidatures', value: AEI_DATA.mock_applications.length },
  { label: 'Messages',     value: AEI_DATA.mock_messages.length },
]

export function Dashboard() {
  const recent = [...AEI_DATA.mock_applications]
    .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at))
    .slice(0, 5)

  return (
    <div>
      <div className="admin-page-head">
        <h1 className="admin-page-title">Dashboard</h1>
        <span style={{ fontSize:12, color:'var(--ivory-mut)', letterSpacing:'.12em' }}>
          AEI Awards · Édition 2026
        </span>
      </div>

      <div className="dashboard-grid">
        {CARDS.map((c) => (
          <div key={c.label} className="dashboard-card">
            <div className="card-label">{c.label}</div>
            <div className="card-value">{c.value}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontFamily:'var(--serif)', fontWeight:500, fontSize:22, color:'var(--ivory)', margin:'0 0 20px' }}>
        Candidatures récentes
      </h2>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Candidat</th>
              <th>Organisation</th>
              <th>Catégorie</th>
              <th>Date</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((app) => (
              <tr key={app.id}>
                <td>{app.name}</td>
                <td>{app.company}</td>
                <td style={{ fontSize:12, color:'var(--ivory-mut)' }}>{app.category}</td>
                <td style={{ fontSize:12 }}>{app.submitted_at}</td>
                <td><StatusBadge status={app.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
