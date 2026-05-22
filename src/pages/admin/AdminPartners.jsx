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
          <h1
            className="text-[28px] font-normal text-[#f1ebdc]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Partenaires & Sponsors
          </h1>
          <p className="text-[#8a8474] text-[11px] tracking-[.18em] uppercase mt-1">{partners.length} partenaires</p>
        </div>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Ajouter</Button>
      </div>

      <div style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#181510', borderBottom: '1px solid rgba(214,188,134,.14)' }}>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Logo & Nom</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Type</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Statut</th>
                <th className="text-right px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(214,188,134,.08)]">
              {loading && <tr><td colSpan={4} className="px-6 py-12 text-center"><Loader2 className="w-5 h-5 animate-spin mx-auto text-[#8a8474]" /></td></tr>}
              {!loading && partners.length === 0 && <tr><td colSpan={4} className="px-6 py-12 text-center text-[#8a8474] text-sm">Aucun partenaire</td></tr>}
              {partners.map((p) => (
                <tr key={p.id} className="hover:bg-[rgba(201,168,106,.03)] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {p.logo_url ? (
                        <img src={p.logo_url} alt={p.name} className="w-12 h-8 object-contain" />
                      ) : (
                        <div
                          className="w-12 h-8 flex items-center justify-center"
                          style={{ border: '1px solid rgba(214,188,134,.14)', background: '#181510' }}
                        >
                          <Building2 className="w-4 h-4 text-[#8a8474]" />
                        </div>
                      )}
                      <span className="font-medium text-[#f1ebdc] text-sm">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 text-xs font-medium ${
                      p.type === 'sponsor'
                        ? 'bg-[rgba(201,168,106,.12)] text-[#c9a86a] border border-[rgba(201,168,106,.3)]'
                        : 'bg-[rgba(99,179,237,.1)] text-[#63b3ed] border border-[rgba(99,179,237,.3)]'
                    }`}>
                      {p.type === 'sponsor' ? 'Sponsor' : 'Partenaire'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => toggleActive(p)} className="text-[#8a8474] hover:text-[#c9a86a] transition-colors">
                      {p.is_active
                        ? <ToggleRight className="w-5 h-5 text-[#48bb78]" />
                        : <ToggleLeft className="w-5 h-5 text-[#8a8474]" />
                      }
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 text-[#8a8474] hover:text-[#c9c3b3] transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 text-[#8a8474] hover:text-[#fc8181] transition-colors">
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
                className="block w-full text-sm text-[#8a8474] file:mr-3 file:py-1.5 file:px-3 file:border file:border-[rgba(214,188,134,.28)] file:text-xs file:font-medium file:text-[#c9a86a] file:bg-transparent hover:file:bg-[rgba(201,168,106,.06)] transition-all"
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
