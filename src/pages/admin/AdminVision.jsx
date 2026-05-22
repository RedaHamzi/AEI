import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Save, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { uploadToCloudinary } from '../../lib/cloudinary'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Textarea } from '../../components/ui/textarea'
import { Label } from '../../components/ui/label'

export default function AdminVision() {
  const [vision, setVision] = useState(null)
  const [loading, setLoading] = useState(true)
  const [imageFile, setImageFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  useEffect(() => {
    supabase.from('vision_content').select('*').limit(1).single().then(({ data }) => {
      if (data) { setVision(data); reset({ ...data }) }
      setLoading(false)
    })
  }, [])

  const onSubmit = async (data) => {
    try {
      let image_url = vision?.image_url || null
      if (imageFile) {
        setUploading(true)
        image_url = await uploadToCloudinary(imageFile, { folder: 'aei-awards/vision' })
        setUploading(false)
      }
      const payload = { ...data, image_url }
      if (vision) {
        await supabase.from('vision_content').update(payload).eq('id', vision.id)
      } else {
        await supabase.from('vision_content').insert(payload)
      }
      toast.success('Vision mise à jour')
    } catch (err) {
      toast.error(err.message)
    }
  }

  if (loading) return (
    <div className="p-6 flex items-center justify-center">
      <Loader2 className="w-6 h-6 animate-spin text-[#c9a86a]" />
    </div>
  )

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1
          className="text-[28px] font-normal text-[#f1ebdc]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Contenu Vision
        </h1>
        <p className="text-[#8a8474] text-[11px] tracking-[.18em] uppercase mt-1">Éditez la section Vision de la page d'accueil</p>
      </div>

      <div className="p-6" style={{ background: '#131108', border: '1px solid rgba(214,188,134,.14)' }}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Titre (FR) *</Label>
              <Input {...register('title_fr', { required: true })} placeholder="Notre Vision" />
            </div>
            <div className="space-y-1.5">
              <Label>Title (EN) *</Label>
              <Input {...register('title_en', { required: true })} placeholder="Our Vision" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Contenu (FR) *</Label>
            <Textarea {...register('content_fr', { required: true })} rows={6} placeholder="Contenu en français..." />
          </div>
          <div className="space-y-1.5">
            <Label>Content (EN) *</Label>
            <Textarea {...register('content_en', { required: true })} rows={6} placeholder="English content..." />
          </div>
          <div className="space-y-1.5">
            <Label>Image (Cloudinary)</Label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              className="block w-full text-sm text-[#8a8474] file:mr-3 file:py-1.5 file:px-3 file:border file:border-[rgba(214,188,134,.28)] file:text-xs file:font-medium file:text-[#c9a86a] file:bg-transparent hover:file:bg-[rgba(201,168,106,.06)] transition-all"
            />
            {vision?.image_url && !imageFile && (
              <img src={vision.image_url} alt="" className="w-32 h-20 object-cover mt-2" style={{ border: '1px solid rgba(214,188,134,.14)' }} />
            )}
          </div>
          <Button type="submit" disabled={isSubmitting || uploading}>
            {(isSubmitting || uploading) ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Sauvegarder
          </Button>
        </form>
      </div>
    </div>
  )
}
