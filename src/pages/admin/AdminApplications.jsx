import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FileText, Eye, Download, Filter, Loader2, ExternalLink } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { formatDate } from '../../lib/utils'
import { Button } from '../../components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select'
import { Textarea } from '../../components/ui/textarea'
import { Label } from '../../components/ui/label'

const statusOptions = [
  { value: 'all', label: 'Tous' },
  { value: 'pending', label: 'En attente' },
  { value: 'reviewed', label: 'Examiné' },
  { value: 'accepted', label: 'Accepté' },
  { value: 'rejected', label: 'Rejeté' },
]

const statusBadge = {
  pending: 'bg-amber-100 text-amber-700',
  reviewed: 'bg-blue-100 text-blue-700',
  accepted: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
}

const statusLabel = { pending: 'En attente', reviewed: 'Examiné', accepted: 'Accepté', rejected: 'Rejeté' }

export default function AdminApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedApp, setSelectedApp] = useState(null)
  const [adminNotes, setAdminNotes] = useState('')
  const [updatingStatus, setUpdatingStatus] = useState(false)

  const fetchApplications = async () => {
    let query = supabase
      .from('applications')
      .select('*, award_categories(name_fr, name_en)')
      .order('submitted_at', { ascending: false })

    if (filter !== 'all') query = query.eq('status', filter)

    const { data } = await query
    if (data) setApplications(data)
    setLoading(false)
  }

  useEffect(() => { fetchApplications() }, [filter])

  const openApp = (app) => {
    setSelectedApp(app)
    setAdminNotes(app.admin_notes || '')
  }

  const updateStatus = async (newStatus) => {
    if (!selectedApp) return
    setUpdatingStatus(true)
    const { error } = await supabase
      .from('applications')
      .update({ status: newStatus, admin_notes: adminNotes })
      .eq('id', selectedApp.id)

    if (error) toast.error(error.message)
    else {
      toast.success('Statut mis à jour')
      setSelectedApp({ ...selectedApp, status: newStatus, admin_notes: adminNotes })
      fetchApplications()
    }
    setUpdatingStatus(false)
  }

  const saveNotes = async () => {
    if (!selectedApp) return
    const { error } = await supabase.from('applications').update({ admin_notes: adminNotes }).eq('id', selectedApp.id)
    if (error) toast.error(error.message)
    else toast.success('Notes sauvegardées')
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Candidatures</h1>
          <p className="text-slate-500 text-sm mt-1">{applications.length} candidature(s)</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Candidat</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Email</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Catégorie</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Statut</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Date</th>
                <th className="text-right px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading && (
                <tr><td colSpan={6} className="px-6 py-12 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto text-slate-300" /></td></tr>
              )}
              {!loading && applications.length === 0 && (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-400">Aucune candidature trouvée</td></tr>
              )}
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900 text-sm">{app.user_name}</div>
                    {app.company_name && <div className="text-slate-400 text-xs">{app.company_name}</div>}
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm">{app.user_email}</td>
                  <td className="px-6 py-4 text-slate-600 text-sm">
                    {app.award_categories?.name_fr || '—'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusBadge[app.status]}`}>
                      {statusLabel[app.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm">{formatDate(app.submitted_at)}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => openApp(app)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application Detail Dialog */}
      <Dialog open={!!selectedApp} onOpenChange={() => setSelectedApp(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Candidature de {selectedApp?.user_name}</DialogTitle>
          </DialogHeader>
          {selectedApp && (
            <div className="space-y-5 mt-4">
              {/* Info grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Email', value: selectedApp.user_email },
                  { label: 'Téléphone', value: selectedApp.user_phone || '—' },
                  { label: 'Entreprise', value: selectedApp.company_name || '—' },
                  { label: 'Catégorie', value: selectedApp.award_categories?.name_fr || '—' },
                  { label: 'Date', value: formatDate(selectedApp.submitted_at) },
                  { label: 'Statut actuel', value: statusLabel[selectedApp.status] },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{label}</div>
                    <div className="text-slate-700 text-sm">{value}</div>
                  </div>
                ))}
              </div>

              {/* Message */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Présentation</div>
                <div className="bg-slate-50 rounded-xl p-4 text-slate-700 text-sm leading-relaxed">
                  {selectedApp.message}
                </div>
              </div>

              {/* Files */}
              {selectedApp.file_urls?.length > 0 && (
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Fichiers joints</div>
                  <div className="space-y-2">
                    {selectedApp.file_urls.map((url, i) => (
                      <a
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[#D4AF37] text-sm hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Fichier {i + 1}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Admin Notes */}
              <div className="space-y-2">
                <Label>Notes administrateur</Label>
                <Textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  rows={3}
                  placeholder="Notes internes..."
                />
                <Button size="sm" variant="dark" onClick={saveNotes}>Sauvegarder les notes</Button>
              </div>

              {/* Status Update */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Mettre à jour le statut</div>
                <div className="flex flex-wrap gap-2">
                  {['pending', 'reviewed', 'accepted', 'rejected'].map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(s)}
                      disabled={updatingStatus || selectedApp.status === s}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                        selectedApp.status === s
                          ? `${statusBadge[s]} border-current`
                          : 'border-slate-200 text-slate-500 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                      } disabled:opacity-50`}
                    >
                      {statusLabel[s]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
