const LABELS = {
  pending:  { fr: 'En attente', en: 'Pending' },
  reviewed: { fr: 'Examiné',    en: 'Reviewed' },
  accepted: { fr: 'Accepté',    en: 'Accepted' },
  rejected: { fr: 'Refusé',     en: 'Rejected' }
}

export function StatusBadge({ status }) {
  const label = LABELS[status]?.fr || status
  return (
    <span className={`status-badge ${status || 'pending'}`}>
      {label}
    </span>
  )
}
