import React, { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Upload, X, FileText, CheckCircle, Send, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { uploadToCloudinary } from '../../lib/cloudinary'
import { getLocalizedField } from '../../lib/utils'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB

const schema = (lang) => z.object({
  user_name: z.string().min(2, lang === 'fr' ? 'Le nom est requis' : 'Name is required'),
  user_email: z.string().email(lang === 'fr' ? 'Email invalide' : 'Invalid email'),
  user_phone: z.string().optional(),
  company_name: z.string().optional(),
  category_id: z.string().min(1, lang === 'fr' ? 'Sélectionnez une catégorie' : 'Select a category'),
  message: z.string().min(50, lang === 'fr' ? 'Au moins 50 caractères requis' : 'At least 50 characters required'),
})

export default function ApplySection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [categories, setCategories] = useState([])
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema(language)) })

  useEffect(() => {
    supabase.from('award_categories').select('id, name_fr, name_en').order('order').then(({ data }) => {
      if (data) setCategories(data)
    })
  }, [])

  const handleFileChange = useCallback((e) => {
    const selected = Array.from(e.target.files || [])
    const valid = selected.filter((f) => {
      if (f.size > MAX_FILE_SIZE) {
        toast.error(`${f.name}: ${t('apply.validation.fileTooLarge')}`)
        return false
      }
      return true
    })
    setFiles((prev) => [...prev, ...valid])
    e.target.value = ''
  }, [t])

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data) => {
    try {
      setUploading(true)
      // Upload files to Cloudinary
      let fileUrls = []
      if (files.length > 0) {
        const toastId = toast.loading(language === 'fr' ? 'Téléchargement des fichiers...' : 'Uploading files...')
        try {
          for (const file of files) {
            const url = await uploadToCloudinary(file, { folder: 'aei-awards/applications' })
            fileUrls.push(url)
          }
          toast.dismiss(toastId)
        } catch (err) {
          toast.dismiss(toastId)
          toast.error(language === 'fr' ? 'Erreur lors du téléchargement' : 'Upload error')
          setUploading(false)
          return
        }
      }
      setUploading(false)

      // Insert into Supabase
      const { error } = await supabase.from('applications').insert({
        ...data,
        file_urls: fileUrls,
        status: 'pending',
      })

      if (error) throw error

      // Send confirmation email via Edge Function
      try {
        await supabase.functions.invoke('send-application-confirmation', {
          body: { email: data.user_email, name: data.user_name, language },
        })
      } catch (e) {
        // Non-critical
        console.warn('Email notification failed:', e)
      }

      setSubmitted(true)
      reset()
      setFiles([])
      toast.success(t('apply.form.success'))
    } catch (error) {
      console.error('Submission error:', error)
      toast.error(t('apply.form.error'))
    }
  }

  if (submitted) {
    return (
      <section id="apply" className="py-16 md:py-24 bg-[#0F172A]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border-2 border-[#D4AF37] flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              {language === 'fr' ? 'Candidature reçue !' : 'Application received!'}
            </h2>
            <p className="text-slate-300 mb-8 leading-relaxed">
              {t('apply.form.success')}
            </p>
            <Button onClick={() => setSubmitted(false)}>
              {language === 'fr' ? 'Soumettre une autre candidature' : 'Submit another application'}
            </Button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="apply" className="py-16 md:py-24 bg-[#0F172A]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-1.5 mb-4">
            <Send className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">
              {language === 'fr' ? 'Postulez maintenant' : 'Apply now'}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('apply.title')}</h2>
          <p className="text-slate-400">{t('apply.subtitle')}</p>
          <div className="gold-line mx-auto mt-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card-dark p-8 border border-white/10"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="user_name" className="text-slate-300">{t('apply.form.name')} *</Label>
                <Input
                  id="user_name"
                  {...register('user_name')}
                  placeholder={t('apply.form.namePlaceholder')}
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-[#D4AF37]"
                />
                {errors.user_name && <p className="text-red-400 text-xs">{errors.user_name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="user_email" className="text-slate-300">{t('apply.form.email')} *</Label>
                <Input
                  id="user_email"
                  type="email"
                  {...register('user_email')}
                  placeholder={t('apply.form.emailPlaceholder')}
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-[#D4AF37]"
                />
                {errors.user_email && <p className="text-red-400 text-xs">{errors.user_email.message}</p>}
              </div>
            </div>

            {/* Phone & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="user_phone" className="text-slate-300">{t('apply.form.phone')}</Label>
                <Input
                  id="user_phone"
                  type="tel"
                  {...register('user_phone')}
                  placeholder={t('apply.form.phonePlaceholder')}
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-[#D4AF37]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company_name" className="text-slate-300">{t('apply.form.company')}</Label>
                <Input
                  id="company_name"
                  {...register('company_name')}
                  placeholder={t('apply.form.companyPlaceholder')}
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className="text-slate-300">{t('apply.form.category')} *</Label>
              <Controller
                name="category_id"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-[#D4AF37]">
                      <SelectValue placeholder={t('apply.form.categoryPlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {getLocalizedField(cat, 'name', language)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.category_id && <p className="text-red-400 text-xs">{errors.category_id.message}</p>}
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message" className="text-slate-300">{t('apply.form.message')} *</Label>
              <Textarea
                id="message"
                {...register('message')}
                rows={6}
                placeholder={t('apply.form.messagePlaceholder')}
                className="bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-[#D4AF37]"
              />
              {errors.message && <p className="text-red-400 text-xs">{errors.message.message}</p>}
            </div>

            {/* File Upload */}
            <div className="space-y-3">
              <Label className="text-slate-300">{t('apply.form.files')}</Label>
              <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-[#D4AF37]/50 transition-colors cursor-pointer relative">
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Upload className="w-8 h-8 text-[#D4AF37]/50 mx-auto mb-2" />
                <p className="text-slate-400 text-sm">
                  {language === 'fr' ? 'Cliquez ou glissez vos fichiers ici' : 'Click or drag your files here'}
                </p>
                <p className="text-slate-500 text-xs mt-1">{t('apply.form.filesHelp')}</p>
              </div>

              {/* File previews */}
              {files.length > 0 && (
                <div className="space-y-2">
                  {files.map((file, i) => (
                    <div key={i} className="flex items-center gap-3 bg-white/5 rounded-lg px-4 py-2.5 border border-white/10">
                      <FileText className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                      <span className="text-slate-300 text-sm flex-1 truncate">{file.name}</span>
                      <span className="text-slate-500 text-xs">{(file.size / 1024 / 1024).toFixed(1)}MB</span>
                      <button
                        type="button"
                        onClick={() => removeFile(i)}
                        className="text-slate-500 hover:text-red-400 transition-colors p-1"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting || uploading}
            >
              {(isSubmitting || uploading) ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {t('apply.form.submitting')}
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  {t('apply.form.submit')}
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
