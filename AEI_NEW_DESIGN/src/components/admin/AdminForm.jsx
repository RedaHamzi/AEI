import { Button } from '../../ui'

export function AdminForm({ title, onSave, onCancel, saving = false, children }) {
  return (
    <div className="admin-form-panel">
      {title && <h3 className="admin-form-title">{title}</h3>}
      <div>{children}</div>
      <div className="admin-form-actions">
        <button type="button" className="table-btn" onClick={onCancel}>Annuler</button>
        <Button type="button" variant="primary" size="sm" onClick={onSave} disabled={saving}>
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </Button>
      </div>
    </div>
  )
}
