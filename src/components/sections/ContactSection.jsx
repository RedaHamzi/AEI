import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Mail, Phone, MapPin, Send, Loader2, MessageCircle } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'

const schema = (lang) => z.object({
  name: z.string().min(2, lang === 'fr' ? 'Le nom est requis' : 'Name is required'),
  email: z.string().email(lang === 'fr' ? 'Email invalide' : 'Invalid email'),
  phone: z.string().optional(),
  message: z.string().min(10, lang === 'fr' ? 'Message trop court' : 'Message too short'),
})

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

      // Send notification email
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
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full px-4 py-1.5 mb-4">
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">
              {language === 'fr' ? 'Nous contacter' : 'Get in touch'}
            </span>
          </div>
          <h2 className="section-heading">{t('contact.title')}</h2>
          <p className="section-subheading">{t('contact.subtitle')}</p>
          <div className="gold-line mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {language === 'fr' ? 'Informations de contact' : 'Contact information'}
              </h3>
              <div className="w-8 h-0.5 bg-[#D4AF37] rounded-full mb-6" />
            </div>

            {contactInfo.map(({ Icon, label, value, href }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{label}</div>
                  {href ? (
                    <a href={href} className="text-slate-700 hover:text-[#D4AF37] transition-colors font-medium">
                      {value}
                    </a>
                  ) : (
                    <div className="text-slate-700 font-medium">{value}</div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Decorative */}
            <div className="mt-10 p-6 bg-[#0F172A] rounded-2xl">
              <p className="text-[#D4AF37] font-serif italic text-lg mb-2">
                {language === 'fr'
                  ? '"L\'excellence algérienne, au coeur de l\'innovation."'
                  : '"Algerian excellence, at the heart of innovation."'}
              </p>
              <div className="w-8 h-0.5 bg-[#D4AF37]/50 rounded-full" />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-8 space-y-5 border border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name">{t('contact.form.name')} *</Label>
                  <Input
                    id="name"
                    {...register('name')}
                    placeholder={t('contact.form.namePlaceholder')}
                  />
                  {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">{t('contact.form.email')} *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder={t('contact.form.emailPlaceholder')}
                  />
                  {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">{t('contact.form.phone')}</Label>
                <Input
                  id="phone"
                  type="tel"
                  {...register('phone')}
                  placeholder={t('contact.form.phonePlaceholder')}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="message">{t('contact.form.message')} *</Label>
                <Textarea
                  id="message"
                  rows={5}
                  {...register('message')}
                  placeholder={t('contact.form.messagePlaceholder')}
                />
                {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
              </div>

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
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
