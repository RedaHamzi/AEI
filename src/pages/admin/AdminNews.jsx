import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, Newspaper, Image, X, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { uploadToCloudinary } from '../../lib/cloudinary'
import { formatDate } from '../../lib/utils'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Textarea } from '../../components/ui/textarea'
import { Label } from '../../components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog'

export default function AdminNews() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [imageFiles, setImageFiles] = useState([])
  const [existingImages, setExistingImages] = useState([])
  const [uploading, setUploading] = useState(false)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const fetchNews = async () => {
    const { data } = await supabase
      .from('news')
      .select('*, news_images(id, image_url, order)')
      .order('published_at', { ascending: false })
    if (data) setNews(data)
    setLoading(false)
  }

  useEffect(() => { fetchNews() }, [])

  const openCreate = () => {
    setEditItem(null); setImageFiles([]); setExistingImages([])
    reset({ published_at: new Date().toISOString().slice(0, 16) })
    setDialogOpen(true)
  }

  const openEdit = (item) => {
    setEditItem(item); setImageFiles([])
    setExistingImages(item.news_images || [])
    reset({ ...item, published_at: new Date(item.published_at).toISOString().slice(0, 16) })
    setDialogOpen(true)
  }

  const removeExistingImage = async (imgId) => {
    await supabase.from('news_images').delete().eq('id', imgId)
    setExistingImages((prev) => prev.filter((i) => i.id !== imgId))
  }

  const onSubmit = async (data) => {
    try {
      const payload = {
        title_fr: data.title_fr,
        title_en: data.title_en,
        content_fr: data.content_fr,
        content_en: data.content_en,
        published_at: new Date(data.published_at).toISOString(),
      }

      let newsId = editItem?.id
      if (editItem) {
        await supabase.from('news').update(payload).eq('id', editItem.id)
        toast.success('Article mis à jour')
      } else {
        const { data: created, error } = await supabase.from('news').insert(payload).select().single()
        if (error) throw error
        newsId = created.id
        toast.success('Article créé')
      }

      // Upload new images
      if (imageFiles.length > 0) {
        setUploading(true)
        const existingCount = existingImages.length
        for (let i = 0; i < imageFiles.length; i++) {
          const url = await uploadToCloudinary(imageFiles[i], { folder: 'aei-awards/news' })
          await supabase.from('news_images').insert({
            news_id: newsId,
            image_url: url,
            order: existingCount + i,
          })
        }
        setUploading(false)
      }

      setDialogOpen(false)
      fetchNews()
    } catch (err) { toast.error(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cet article ?')) return
    await supabase.from('news').delete().eq('id', id)
    toast.success('Supprimé')
    fetchNews()
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Actualités</h1>
          <p className="text-slate-500 text-sm mt-1">{news.length} articles</p>
        </div>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Ajouter</Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Titre FR</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Images</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Date</th>
                <th className="text-right px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading && <tr><td colSpan={4} className="px-6 py-12 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto text-slate-300" /></td></tr>}
              {!loading && news.length === 0 && <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">Aucun article</td></tr>}
              {news.map((article) => (
                <tr key={article.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {article.news_images?.[0]?.image_url ? (
                        <img src={article.news_images[0].image_url} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                          <Newspaper className="w-5 h-5 text-slate-300" />
                        </div>
                      )}
                      <span className="font-medium text-slate-900 text-sm line-clamp-1">{article.title_fr}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm">{article.news_images?.length || 0}</td>
                  <td className="px-6 py-4 text-slate-500 text-sm">{formatDate(article.published_at)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(article)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(article.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors">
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
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editItem ? 'Modifier l\'article' : 'Nouvel article'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Titre (FR) *</Label>
                <Input {...register('title_fr', { required: true })} placeholder="Titre en français" />
              </div>
              <div className="space-y-1.5">
                <Label>Titre (EN) *</Label>
                <Input {...register('title_en', { required: true })} placeholder="English title" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Contenu (FR)</Label>
              <Textarea {...register('content_fr')} rows={5} placeholder="Contenu en français..." />
            </div>
            <div className="space-y-1.5">
              <Label>Contenu (EN)</Label>
              <Textarea {...register('content_en')} rows={5} placeholder="English content..." />
            </div>
            <div className="space-y-1.5">
              <Label>Date de publication</Label>
              <Input type="datetime-local" {...register('published_at')} />
            </div>

            {/* Existing images */}
            {existingImages.length > 0 && (
              <div className="space-y-2">
                <Label>Images existantes</Label>
                <div className="flex flex-wrap gap-2">
                  {existingImages.map((img) => (
                    <div key={img.id} className="relative group">
                      <img src={img.image_url} alt="" className="w-20 h-20 rounded-xl object-cover border border-slate-200" />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(img.id)}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <Label>Ajouter des images</Label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setImageFiles(Array.from(e.target.files))}
                className="block w-full text-sm text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37]/10 file:text-[#D4AF37]"
              />
              {imageFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {imageFiles.map((f, i) => (
                    <div key={i} className="flex items-center gap-1 bg-slate-50 rounded-lg px-2 py-1 text-xs text-slate-600">
                      <Image className="w-3 h-3 text-[#D4AF37]" />
                      {f.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Annuler</Button>
              <Button type="submit" disabled={isSubmitting || uploading}>
                {(isSubmitting || uploading) && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editItem ? 'Mettre à jour' : 'Publier'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
