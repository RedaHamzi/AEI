import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, User, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { uploadToCloudinary } from '../../lib/cloudinary'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Textarea } from '../../components/ui/textarea'
import { Label } from '../../components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog'

export default function AdminJury() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [photoFile, setPhotoFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const fetchMembers = async () => {
    const { data } = await supabase.from('jury_members').select('*').order('order')
    if (data) setMembers(data)
    setLoading(false)
  }

  useEffect(() => { fetchMembers() }, [])

  const openCreate = () => { setEditItem(null); setPhotoFile(null); reset({}); setDialogOpen(true) }
  const openEdit = (item) => { setEditItem(item); setPhotoFile(null); reset({ ...item }); setDialogOpen(true) }

  const onSubmit = async (data) => {
    try {
      let photo_url = editItem?.photo_url || null
      if (photoFile) {
        setUploading(true)
        photo_url = await uploadToCloudinary(photoFile, { folder: 'aei-awards/jury' })
        setUploading(false)
      }
      const payload = { ...data, photo_url, order: parseInt(data.order) || 0 }
      if (editItem) {
        await supabase.from('jury_members').update(payload).eq('id', editItem.id)
        toast.success('Membre mis à jour')
      } else {
        await supabase.from('jury_members').insert(payload)
        toast.success('Membre ajouté')
      }
      setDialogOpen(false)
      fetchMembers()
    } catch (err) { toast.error(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Confirmer la suppression ?')) return
    await supabase.from('jury_members').delete().eq('id', id)
    toast.success('Supprimé')
    fetchMembers()
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-[28px] font-normal text-[#f1ebdc]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Membres du Jury
          </h1>
          <p className="text-[#8a8474] text-[11px] tracking-[.18em] uppercase mt-1">Gérez les membres du jury</p>
        </div>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Ajouter</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading && [...Array(6)].map((_, i) => (
          <div key={i} className="h-36 opacity-30" style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }} />
        ))}
        {!loading && members.length === 0 && (
          <div className="col-span-full text-center py-12 text-[#8a8474] text-sm">Aucun membre du jury</div>
        )}
        {members.map((member) => (
          <div
            key={member.id}
            className="p-5 flex items-start gap-4"
            style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}
          >
            <div
              className="w-14 h-14 overflow-hidden flex-shrink-0 flex items-center justify-center"
              style={{ border: '1px solid rgba(214,188,134,.14)', background: '#181510' }}
            >
              {member.photo_url ? (
                <img src={member.photo_url} alt={member.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-6 h-6 text-[#8a8474]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-[#f1ebdc] text-sm truncate">{member.name}</div>
              <div className="text-[#c9a86a] text-[11px] tracking-[.1em] mt-0.5 truncate">{member.title_fr}</div>
              <div className="text-[#8a8474] text-xs mt-1 line-clamp-2">{member.bio_fr}</div>
            </div>
            <div className="flex flex-col gap-1 flex-shrink-0">
              <button onClick={() => openEdit(member)} className="p-1.5 text-[#8a8474] hover:text-[#c9c3b3] transition-colors">
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => handleDelete(member.id)} className="p-1.5 text-[#8a8474] hover:text-[#fc8181] transition-colors">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editItem ? 'Modifier' : 'Nouveau membre du jury'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <div className="space-y-1.5">
              <Label>Nom complet *</Label>
              <Input {...register('name', { required: true })} placeholder="Nom complet" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Titre (FR)</Label>
                <Input {...register('title_fr')} placeholder="Titre en français" />
              </div>
              <div className="space-y-1.5">
                <Label>Titre (EN)</Label>
                <Input {...register('title_en')} placeholder="English title" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Bio (FR)</Label>
              <Textarea {...register('bio_fr')} rows={3} placeholder="Biographie en français" />
            </div>
            <div className="space-y-1.5">
              <Label>Bio (EN)</Label>
              <Textarea {...register('bio_en')} rows={3} placeholder="English biography" />
            </div>
            <div className="space-y-1.5">
              <Label>Ordre</Label>
              <Input type="number" {...register('order')} placeholder="0" />
            </div>
            <div className="space-y-1.5">
              <Label>Photo</Label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPhotoFile(e.target.files[0])}
                className="block w-full text-sm text-[#8a8474] file:mr-3 file:py-1.5 file:px-3 file:border file:border-[rgba(214,188,134,.28)] file:text-xs file:font-medium file:text-[#c9a86a] file:bg-transparent hover:file:bg-[rgba(201,168,106,.06)] transition-all"
              />
              {editItem?.photo_url && !photoFile && (
                <img src={editItem.photo_url} alt="" className="w-12 h-12 object-cover mt-2" style={{ border: '1px solid rgba(214,188,134,.14)' }} />
              )}
            </div>
            <DialogFooter className="gap-2 pt-2">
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
