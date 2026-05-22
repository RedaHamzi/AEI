import React, { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Upload, X, FileText, Send, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { uploadToCloudinary } from '../../lib/cloudinary'
import { getLocalizedField } from '../../lib/utils'
import { Button } from '../ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { fadeUp, stagger, goldLine } from '../../lib/animations'

const MAX_FILE_SIZE = 5 * 1024 * 1024

const schema = (lang) => z.object({
  user_name: z.string().min(2, lang === 'fr' ? 'Le nom est requis' : 'Name is required'),
  user_email: z.string().email(lang === 'fr' ? 'Email invalide' : 'Invalid email'),
  user_phone: z.string().optional(),
  company_name: z.string().optional(),
  category_id: z.string().min(1, lang === 'fr' ? 'Sélectionnez une catégorie' : 'Select a category'),
  message: z.string().min(50, lang === 'fr' ? 'Au moins 50 caractères requis' : 'At least 50 characters required'),
})

function FieldWrap({ label, required, error, children }) {
  return (
    <div className="field-line">
      <label>
        {label}
        {required && <span style={{ color: '#c9a86a' }}> *</span>}
      </label>
      {children}
      {error && (
        <span style={{ color: '#d97676', fontSize: '11px', letterSpacing: '.12em', textTransform: 'uppercase' }}>
          {error}
        </span>
      )}
    </div>
  )
}

function SuccessState({ language, onReset }) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="text-center"
    >
      {/* Animated SVG checkmark */}
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
        style={{ border: '2px solid rgba(201,168,106,.4)', background: 'rgba(201,168,106,.08)' }}
      >
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <motion.circle
            cx="22" cy="22" r="20"
            stroke="#c9a86a"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
          <motion.path
            d="M13 22 L19.5 28.5 L31 16"
            stroke="#c9a86a"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <h2
          className="display mb-4"
          style={{ fontSize: 'clamp(32px,4vw,52px)', color: '#f1ebdc' }}
        >
          {language === 'fr' ? 'Candidature reçue !' : 'Application received!'}
        </h2>
        <p className="lead mx-auto mb-8 text-center">{language === 'fr' ? 'Nous avons bien reçu votre candidature et reviendrons vers vous prochainement.' : 'We have received your application and will get back to you shortly.'}</p>
        <motion.div whileTap={{ scale: 0.94 }} transition={{ type: 'spring', stiffness: 400 }}>
          <Button onClick={onReset}>
            {language === 'fr' ? 'Soumettre une autre candidature' : 'Submit another application'}
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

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

      const { error } = await supabase.from('applications').insert({
        ...data,
        file_urls: fileUrls,
        status: 'pending',
      })
      if (error) throw error

      try {
        await supabase.functions.invoke('send-application-confirmation', {
          body: { email: data.user_email, name: data.user_name, language },
        })
      } catch (e) {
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

  return (
    <section id="apply" className="aei-section" style={{ background: '#0d0c09', isolation: 'isolate', position: 'relative' }}>
      <div className="apply-band-bg" aria-hidden="true" />
      <div className="aei-container" style={{ maxWidth: '800px' }}>
        <AnimatePresence mode="wait">
          {submitted ? (
            <SuccessState key="success" language={language} onReset={() => setSubmitted(false)} />
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              {/* Section header */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="text-center mb-12"
              >
                <span className="eyebrow mb-4 block justify-center">
                  {language === 'fr' ? 'Postulez maintenant' : 'Apply now'}
                </span>
                <h2
                  className="display mt-3"
                  style={{ fontSize: 'clamp(34px,4.4vw,60px)', color: '#f1ebdc' }}
                >
                  {t('apply.title')}
                </h2>
                {/* Gold animated underline */}
                <motion.span
                  variants={goldLine}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="block h-px mt-4 mx-auto origin-left"
                  style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', maxWidth: '200px' }}
                />
                <p className="lead mt-4 mx-auto text-center">{t('apply.subtitle')}</p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: 0.15 }}
                className="form-card-dark"
              >
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Stagger form rows */}
                  <motion.div
                    className="grid gap-[22px]"
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {/* Name & Email */}
                    <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-[22px]">
                      <FieldWrap label={t('apply.form.name')} required error={errors.user_name?.message}>
                        <input
                          id="user_name"
                          {...register('user_name')}
                          placeholder={t('apply.form.namePlaceholder')}
                        />
                      </FieldWrap>
                      <FieldWrap label={t('apply.form.email')} required error={errors.user_email?.message}>
                        <input
                          id="user_email"
                          type="email"
                          {...register('user_email')}
                          placeholder={t('apply.form.emailPlaceholder')}
                        />
                      </FieldWrap>
                    </motion.div>

                    {/* Phone & Company */}
                    <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-[22px]">
                      <FieldWrap label={t('apply.form.phone')}>
                        <input
                          id="user_phone"
                          type="tel"
                          {...register('user_phone')}
                          placeholder={t('apply.form.phonePlaceholder')}
                        />
                      </FieldWrap>
                      <FieldWrap label={t('apply.form.company')}>
                        <input
                          id="company_name"
                          {...register('company_name')}
                          placeholder={t('apply.form.companyPlaceholder')}
                        />
                      </FieldWrap>
                    </motion.div>

                    {/* Category */}
                    <motion.div variants={fadeUp}>
                      <FieldWrap label={t('apply.form.category')} required error={errors.category_id?.message}>
                        <Controller
                          name="category_id"
                          control={control}
                          render={({ field }) => (
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger>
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
                      </FieldWrap>
                    </motion.div>

                    {/* Message */}
                    <motion.div variants={fadeUp}>
                      <FieldWrap label={t('apply.form.message')} required error={errors.message?.message}>
                        <textarea
                          id="message"
                          {...register('message')}
                          rows={6}
                          placeholder={t('apply.form.messagePlaceholder')}
                          style={{ resize: 'vertical', minHeight: '120px' }}
                        />
                      </FieldWrap>
                    </motion.div>

                    {/* File Upload */}
                    <motion.div variants={fadeUp} className="grid gap-[10px]">
                      <label
                        style={{ fontSize: '10px', letterSpacing: '.26em', textTransform: 'uppercase', color: '#8a8474' }}
                      >
                        {t('apply.form.files')}
                      </label>
                      <div className="file-drop-dark">
                        <input
                          type="file"
                          multiple
                          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                          onChange={handleFileChange}
                        />
                        <Upload className="w-6 h-6 text-[#c9a86a] mx-auto mb-2" aria-hidden="true" />
                        <p className="text-[#c9c3b3] text-sm">
                          {language === 'fr' ? 'Cliquez ou glissez vos fichiers ici' : 'Click or drag your files here'}
                        </p>
                        <em
                          style={{ fontStyle: 'normal', fontSize: '11px', letterSpacing: '.18em', textTransform: 'uppercase', display: 'block', marginTop: '6px', color: '#8a8474' }}
                        >
                          {t('apply.form.filesHelp')}
                        </em>
                      </div>

                      {/* File previews */}
                      {files.length > 0 && (
                        <div className="grid gap-[10px] mt-1">
                          {files.map((file, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 12 }}
                              transition={{ duration: 0.25 }}
                              className="flex items-center gap-[14px] px-[14px] py-[10px] border border-[rgba(214,188,134,.14)]"
                              style={{ background: 'rgba(0,0,0,.25)' }}
                            >
                              <FileText className="w-4 h-4 text-[#c9a86a] flex-shrink-0" aria-hidden="true" />
                              <span className="text-[#f1ebdc] text-sm flex-1 truncate">{file.name}</span>
                              <span className="text-[#8a8474] text-[10px] tracking-[.18em]">
                                {(file.size / 1024 / 1024).toFixed(1)}MB
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFile(i)}
                                className="text-[#8a8474] w-7 h-7 rounded-full border border-[rgba(214,188,134,.28)] grid place-items-center"
                                aria-label="Remove file"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.div>

                    {/* Submit */}
                    <motion.div variants={fadeUp}>
                      <motion.div whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full mt-2"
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
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
