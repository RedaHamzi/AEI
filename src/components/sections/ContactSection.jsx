import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { Button } from '../ui/button'
import { fadeUp, slideLeft, slideRight, goldLine } from '../../lib/animations'

const schema = (lang) => z.object({
  name: z.string().min(2, lang === 'fr' ? 'Le nom est requis' : 'Name is required'),
  email: z.string().email(lang === 'fr' ? 'Email invalide' : 'Invalid email'),
  phone: z.string().optional(),
  message: z.string().min(10, lang === 'fr' ? 'Message trop court' : 'Message too short'),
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

export default function ContactSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [settings, setSettings] = useState({})

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema(language)) })

  useEffect(() => {
    supabase.from('site_settings').select('key, value').then(({ data }) => {
      if (data) {
        const s = {}
        data.forEach((row) => (s[row.key] = row.value))
        setSettings(s)
      }
    })
  }, [])

  const onSubmit = async (data) => {
    try {
      const { error } = await supabase.from('contact_messages').insert(data)
      if (error) throw error

      try {
        await supabase.functions.invoke('send-contact-notification', {
          body: { ...data, adminEmail: settings.contact_email, language },
        })
      } catch (e) {
        console.warn('Email notification failed:', e)
      }

      toast.success(t('contact.form.success'))
      reset()
    } catch (error) {
      toast.error(t('contact.form.error'))
    }
  }

  const contactInfo = [
    {
      Icon: Mail,
      label: t('contact.info.email'),
      value: settings.contact_email || 'contact@aeiawards.dz',
      href: `mailto:${settings.contact_email || 'contact@aeiawards.dz'}`,
    },
    {
      Icon: Phone,
      label: t('contact.info.phone'),
      value: settings.phone || '+213 123 456 789',
      href: `tel:${settings.phone || '+213123456789'}`,
    },
    {
      Icon: MapPin,
      label: t('contact.info.address'),
      value: settings[`address_${language}`] || (language === 'fr' ? 'Alger, Algérie' : 'Algiers, Algeria'),
      href: null,
    },
  ]

  return (
    <section id="contact" className="aei-section" style={{ background: '#0d0c09' }}>
      <div className="aei-container">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16"
        >
          <span className="eyebrow mb-4 block">
            {language === 'fr' ? 'Nous contacter' : 'Get in touch'}
          </span>
          <h2
            className="display mt-3"
            style={{ fontSize: 'clamp(34px,4.4vw,60px)', color: '#f1ebdc' }}
          >
            {t('contact.title')}
          </h2>
          {/* Gold animated underline */}
          <motion.span
            variants={goldLine}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="block h-px mt-4 origin-left"
            style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', maxWidth: '200px' }}
          />
          <p className="lead mt-4">{t('contact.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10">
          {/* Contact Info */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-8"
          >
            <div>
              <h3
                className="text-[22px] font-medium mb-2 text-[#f1ebdc]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {language === 'fr' ? 'Informations de contact' : 'Contact information'}
              </h3>
              <div className="w-8 h-px bg-[#c9a86a] opacity-70 mb-6" />
            </div>

            {contactInfo.map(({ Icon, label, value, href }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex items-start gap-4"
              >
                {/* Icon container with hover animation */}
                <motion.div
                  whileHover={{ scale: 1.18, rotate: -8 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                  className="w-12 h-12 flex items-center justify-center flex-shrink-0 relative"
                  style={{ border: '1px solid rgba(214,188,134,.28)', background: 'rgba(201,168,106,.06)' }}
                >
                  {/* Gold pulse overlay on hover */}
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                    style={{ background: '#D4AF37' }}
                    aria-hidden="true"
                  />
                  <Icon className="w-5 h-5 text-[#c9a86a] relative z-10" />
                </motion.div>
                <div>
                  <div
                    className="mb-1"
                    style={{ fontSize: '10px', letterSpacing: '.26em', textTransform: 'uppercase', color: '#8a8474' }}
                  >
                    {label}
                  </div>
                  {href ? (
                    <a href={href} className="text-[#c9c3b3] text-sm font-medium">
                      {value}
                    </a>
                  ) : (
                    <div className="text-[#c9c3b3] text-sm font-medium">{value}</div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Pull quote */}
            <div
              className="mt-10 p-6 border border-[rgba(214,188,134,.14)]"
              style={{ background: 'rgba(0,0,0,.25)' }}
            >
              <p
                className="text-[#c9a86a] text-[18px] leading-[1.35]"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}
              >
                {language === 'fr'
                  ? '"L\'excellence algérienne, au cœur de l\'innovation."'
                  : '"Algerian excellence, at the heart of innovation."'}
              </p>
              <div className="w-8 h-px bg-[#c9a86a] opacity-50 mt-4" />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="form-card-dark grid gap-[22px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[22px]">
                <FieldWrap label={t('contact.form.name')} required error={errors.name?.message}>
                  <input
                    id="name"
                    {...register('name')}
                    placeholder={t('contact.form.namePlaceholder')}
                  />
                </FieldWrap>
                <FieldWrap label={t('contact.form.email')} required error={errors.email?.message}>
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder={t('contact.form.emailPlaceholder')}
                  />
                </FieldWrap>
              </div>

              <FieldWrap label={t('contact.form.phone')}>
                <input
                  id="phone"
                  type="tel"
                  {...register('phone')}
                  placeholder={t('contact.form.phonePlaceholder')}
                />
              </FieldWrap>

              <FieldWrap label={t('contact.form.message')} required error={errors.message?.message}>
                <textarea
                  id="message"
                  rows={5}
                  {...register('message')}
                  placeholder={t('contact.form.messagePlaceholder')}
                  style={{ resize: 'vertical', minHeight: '120px' }}
                />
              </FieldWrap>

              <motion.div whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t('contact.form.submitting')}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      {t('contact.form.submit')}
                    </>
                  )}
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
