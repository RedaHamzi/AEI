import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, Award, Star, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { uploadToCloudinary } from '../../lib/cloudinary'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Textarea } from '../../components/ui/textarea'
import { Label } from '../../components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog'

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [iconFile, setIconFile] = useState(null)

  const { register, handleSubmit, reset, setValue, formState: { isSubmitting } } = useForm()

  const fetchCategories = async () => {
    const { data } = await supabase.from('award_categories').select('*').order('order')
    if (data) setCategories(data)
    setLoading(false)
  }

  useEffect(() => { fetchCategories() }, [])

  const openCreate = () => {
    setEditItem(null)
    setIconFile(null)
    reset({})
    setDialogOpen(true)
  }

  const openEdit = (item) => {
    setEditItem(item)
    setIconFile(null)
    reset({ ...item })
    setDialogOpen(true)
  }

  const onSubmit = async (data) => {
    try {
      let icon_url = editItem?.icon_url || null
      if (iconFile) {
        setUploading(true)
        icon_url = await uploadToCloudinary(iconFile, { folder: 'aei-awards/categories' })
        setUploading(false)
      }

      const payload = { ...data, icon_url, order: parseInt(data.order) || 0 }

      if (editItem) {
        const { error } = await supabase.from('award_categories').update(payload).eq('id', editItem.id)
        if (error) throw error
        toast.success('Catégorie mise à jour')
      } else {
        const { error } = await supabase.from('award_categories').insert(payload)
        if (error) throw error
        toast.success('Catégorie créée')
      }

      setDialogOpen(false)
      fetchCategories()
    } catch (err) {
      toast.error(err.message || 'Erreur')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Confirmer la suppression ?')) return
    const { error } = await supabase.from('award_categories').delete().eq('id', id)
    if (error) toast.error(error.message)
    else { toast.success('Supprimé'); fetchCategories() }
  }

  const toggleFeatured = async (item) => {
    await supabase.from('award_categories').update({ is_featured: !item.is_featured }).eq('id', item.id)
    fetchCategories()
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-[28px] font-normal text-[#f1ebdc]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Catégories de Prix
          </h1>
          <p className="text-[#8a8474] text-[11px] tracking-[.18em] uppercase mt-1">Gérez les catégories des AEI Awards</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="w-4 h-4 mr-2" /> Ajouter
        </Button>
      </div>

      <div style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#181510', borderBottom: '1px solid rgba(214,188,134,.14)' }}>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Nom FR</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Nom EN</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Ordre</th>
                <th className="text-left px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Vedette</th>
                <th className="text-right px-6 py-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#8a8474]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(214,188,134,.08)]">
              {loading && (
                <tr><td colSpan={5} className="px-6 py-12 text-center"><Loader2 className="w-5 h-5 animate-spin mx-auto text-[#8a8474]" /></td></tr>
              )}
              {!loading && categories.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-[#8a8474] text-sm">Aucune catégorie</td></tr>
              )}
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-[rgba(201,168,106,.03)] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {cat.icon_url ? (
                        <img src={cat.icon_url} alt="" className="w-8 h-8 object-contain" />
                      ) : (
                        <div
                          className="w-8 h-8 flex items-center justify-center flex-shrink-0"
                          style={{ border: '1px solid rgba(214,188,134,.28)', background: 'rgba(201,168,106,.06)' }}
                        >
                          <Award className="w-4 h-4 text-[#c9a86a]" />
                        </div>
                      )}
                      <span className="font-medium text-[#f1ebdc] text-sm">{cat.name_fr}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#8a8474] text-sm">{cat.name_en}</td>
                  <td className="px-6 py-4 text-[#8a8474] text-sm">{cat.order}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleFeatured(cat)}
                      className={`p-1.5 transition-colors ${cat.is_featured ? 'text-[#c9a86a]' : 'text-[#8a8474] hover:text-[#c9a86a]'}`}
                    >
                      <Star className="w-4 h-4" fill={cat.is_featured ? 'currentColor' : 'none'} />
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(cat)} className="p-1.5 text-[#8a8474] hover:text-[#c9c3b3] transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-[#8a8474] hover:text-[#fc8181] transition-colors">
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

      {/* Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editItem ? 'Modifier la catégorie' : 'Nouvelle catégorie'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Nom (FR) *</Label>
                <Input {...register('name_fr', { required: true })} placeholder="Nom français" />
              </div>
              <div className="space-y-1.5">
                <Label>Nom (EN) *</Label>
                <Input {...register('name_en', { required: true })} placeholder="English name" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Slug *</Label>
              <Input {...register('slug', { required: true })} placeholder="slug-de-la-categorie" />
            </div>
            <div className="space-y-1.5">
              <Label>Description (FR)</Label>
              <Textarea {...register('description_fr')} rows={3} placeholder="Description en français" />
            </div>
            <div className="space-y-1.5">
              <Label>Description (EN)</Label>
              <Textarea {...register('description_en')} rows={3} placeholder="English description" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Ordre</Label>
                <Input type="number" {...register('order')} placeholder="0" />
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input type="checkbox" id="is_featured" {...register('is_featured')} className="rounded accent-[#c9a86a]" />
                <Label htmlFor="is_featured">Vedette</Label>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Icône (Cloudinary)</Label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setIconFile(e.target.files[0])}
                className="block w-full text-sm text-[#8a8474] file:mr-3 file:py-1.5 file:px-3 file:border file:border-[rgba(214,188,134,.28)] file:text-xs file:font-medium file:text-[#c9a86a] file:bg-transparent hover:file:bg-[rgba(201,168,106,.06)] transition-all"
              />
              {editItem?.icon_url && !iconFile && (
                <img src={editItem.icon_url} alt="" className="w-10 h-10 object-contain mt-2" style={{ border: '1px solid rgba(214,188,134,.14)' }} />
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
