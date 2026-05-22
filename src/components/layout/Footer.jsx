import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { supabase } from '../../lib/supabaseClient'
import { Mail, Phone, MapPin } from 'lucide-react'
import { fadeUp, stagger, goldLine } from '../../lib/animations'

function StarMark({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path fill="currentColor" d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z" />
    </svg>
  )
}

export default function Footer() {
  const { t } = useTranslation()
  const [settings, setSettings] = useState({})

  useEffect(() => {
    async function fetchSettings() {
      const { data } = await supabase.from('site_settings').select('key, value')
      if (data) {
        const s = {}
        data.forEach((row) => (s[row.key] = row.value))
        setSettings(s)
      }
    }
    fetchSettings()
  }, [])

  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[rgba(214,188,134,.14)] pt-20 pb-8" style={{ background: '#0a0907', color: '#c9c3b3' }}>
      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,56px)]">

        {/* Columns — stagger entrance */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-10"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Brand col */}
          <motion.div variants={fadeUp} className="md:col-span-1">
            <div className="inline-flex items-center gap-3 mb-[18px]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              <StarMark className="w-[22px] h-[22px] text-[#c9a86a] flex-shrink-0" />
              <span className="font-semibold text-[18px] tracking-[.14em] text-[#f1ebdc] uppercase">
                AEI Awards
              </span>
            </div>
            <p className="text-[#8a8474] text-sm max-w-[38ch] leading-relaxed">
              {t('footer.description')}
            </p>
            {/* Social icons with hover animation */}
            <div className="flex gap-3 mt-6">
              {['Li', 'Tw', 'Fb', 'Ig'].map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  aria-label={s}
                  whileHover={{ scale: 1.2, y: -3, color: '#D4AF37' }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                  className="w-9 h-9 border border-[rgba(214,188,134,.28)] rounded-full grid place-items-center text-[#8a8474] text-[11px] tracking-[.1em]"
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div variants={fadeUp}>
            <h4 className="text-[11px] tracking-[.26em] uppercase text-[#c9a86a] font-medium mb-[18px]"
              style={{ fontFamily: "'Manrope', sans-serif" }}>
              {t('footer.quickLinks')}
            </h4>
            <ul className="list-none p-0 m-0 grid gap-[10px] text-sm">
              {[
                { label: t('nav.home'), href: '/' },
                { label: t('nav.apply'), href: '/#apply' },
                { label: t('nav.contact'), href: '/#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-[#8a8474]">{link.label}</Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp}>
            <h4 className="text-[11px] tracking-[.26em] uppercase text-[#c9a86a] font-medium mb-[18px]"
              style={{ fontFamily: "'Manrope', sans-serif" }}>
              Contact
            </h4>
            <ul className="list-none p-0 m-0 grid gap-3 text-sm">
              {settings.contact_email && (
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#c9a86a] mt-0.5 flex-shrink-0" />
                  <a href={`mailto:${settings.contact_email}`} className="text-[#8a8474]">
                    {settings.contact_email}
                  </a>
                </li>
              )}
              {settings.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#c9a86a] mt-0.5 flex-shrink-0" />
                  <a href={`tel:${settings.phone}`} className="text-[#8a8474]">
                    {settings.phone}
                  </a>
                </li>
              )}
              {(settings.address_fr || settings.address_en) && (
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#c9a86a] mt-0.5 flex-shrink-0" />
                  <span className="text-[#8a8474]">
                    {settings.address_fr || settings.address_en}
                  </span>
                </li>
              )}
            </ul>
          </motion.div>

          {/* Edition note */}
          <motion.div variants={fadeUp}>
            <h4 className="text-[11px] tracking-[.26em] uppercase text-[#c9a86a] font-medium mb-[18px]"
              style={{ fontFamily: "'Manrope', sans-serif" }}>
              Édition
            </h4>
            <p
              className="text-[#8a8474] text-sm"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Algeria Excellence &amp; Innovation Awards
            </p>
            <p className="text-[#8a8474] text-[12px] tracking-[.18em] uppercase mt-2">
              ALGIERS · MMXXVI
            </p>
          </motion.div>
        </motion.div>

        {/* Gold animated divider */}
        <motion.div
          variants={goldLine}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 h-px origin-left"
          style={{ background: 'linear-gradient(90deg, transparent, #D4AF37 30%, #D4AF37 70%, transparent)' }}
        />

        {/* Bottom bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-7 flex flex-wrap justify-between gap-4 text-[12px] text-[#8a8474] tracking-[.02em]"
        >
          <p>&copy; {currentYear} AEI Awards. {t('footer.copyright')}</p>
          <p>{t('footer.madeWith')}</p>
        </motion.div>
      </div>
    </footer>
  )
}
