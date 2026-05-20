import React, { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, Building2, Loader2, ToggleLeft, ToggleRight } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { uploadToCloudinary } from '../../lib/cloudinary'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select'

export default function AdminPartners() {
  const [partners, setPartners] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [logoFile, setLogoFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const { register, handleSubmit, reset, control, formState: { isSubmitting } } = useForm()

  const fetchPartners = async () => {
    const { data } = await supabase.from('partners').select('*').order('order')
    if (data) setPartners(data)
    setLoading(false)
  }

  useEffect(() => { fetchPartners() }, [])

  const openCreate = () => { setEditItem(null); setLogoFile(null); reset({ type: 'partner', is_active: true }); setDialogOpen(true) }
  const openEdit = (item) => { setEditItem(item); setLogoFile(null); reset({ ...item }); setDialogOpen(true) }

  const onSubmit = async (data) => {
    try {
      let logo_url = editItem?.logo_url || null
      if (logoFile) {
        setUploading(true)
        logo_url = await uploadToCloudinary(logoFile, { folder: 'aei-awards/partners' })
        setUploading(false)
      }
      if (!logo_url && !editItem) { toast.error('Logo requis'); return }
      const payload = { ...data, logo_url, order: parseInt(data.order) || 0 }
      if (editItem) {
        await supabase.from('partners').update(payload).eq('id', editItem.id)
        toast.success('Partenaire mis à jour')
      } else {
        await supabase.from('partners').insert(payload)
        toast.success('Partenaire ajouté')
      }
      setDialogOpen(false)
      fetchPartners()
    } catch (err) { toast.error(err.message) }
  }

  const toggleActive = async (item) => {
    await supabase.from('partners').update({ is_active: !item.is_active }).eq('id', item.id)
    fetchPartners()
  }

  const handleDelete = async (id) => {
    if (!confirm('Confirmer ?')) return
    await supabase.from('partners').delete().eq('id', id)
    toast.success('Supprimé')
    fetchPartners()
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Partenaires & Sponsors</h1>
          <p className="text-slate-500 text-sm mt-1">{partners.length} partenaires</p>
        </div>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Ajouter</Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Logo & Nom</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Type</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Statut</th>
                <th className="text-right px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading && <tr><td colSpan={4} className="px-6 py-12 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto text-slate-300" /></td></tr>}
              {!loading && partners.length === 0 && <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">Aucun partenaire</td></tr>}
              {partners.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {p.logo_url ? (
                        <img src={p.logo_url} alt={p.name} className="w-12 h-8 object-contain rounded" />
                      ) : (
                        <div className="w-12 h-8 bg-slate-100 rounded flex items-center justify-center">
                          <Building2 className="w-4 h-4 text-slate-300" />
                        </div>
                      )}
                      <span className="font-medium text-slate-900 text-sm">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${p.type === 'sponsor' ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'bg-blue-50 text-blue-600'}`}>
                      {p.type === 'sponsor' ? 'Sponsor' : 'Partenaire'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => toggleActive(p)} className="text-slate-400 hover:text-[#D4AF37] transition-colors">
                      {p.is_active ? <ToggleRight className="w-5 h-5 text-emerald-500" /> : <ToggleLeft className="w-5 h-5 text-slate-300" />}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editItem ? 'Modifier' : 'Nouveau partenaire'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <div className="space-y-1.5">
              <Label>Nom *</Label>
              <Input {...register('name', { required: true })} placeholder="Nom de l'organisation" />
            </div>
            <div className="space-y-1.5">
              <Label>Site web</Label>
              <Input {...register('website_url')} placeholder="https://..." type="url" />
            </div>
            <div className="space-y-1.5">
              <Label>Type *</Label>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="partner">Partenaire</SelectItem>
                      <SelectItem value="sponsor">Sponsor</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Logo {!editItem && '*'}</Label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setLogoFile(e.target.files[0])}
                className="block w-full text-sm text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37]/10 file:text-[#D4AF37]"
              />
              {editItem?.logo_url && !logoFile && (
                <img src={editItem.logo_url} alt="" className="h-8 object-contain mt-2" />
              )}
            </div>
            <div className="space-y-1.5">
              <Label>Ordre</Label>
              <Input type="number" {...register('order')} placeholder="0" />
            </div>
            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Annuler</Button>
              <Button type="submit" disabled={isSubmitting || uploading}>
                {(isSubmitting || uploading) && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editItem ? 'Mettre à jour' : 'Créer'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
