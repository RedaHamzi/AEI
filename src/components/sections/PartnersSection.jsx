import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { fadeUp, scaleIn, stagger, goldLine } from '../../lib/animations'

function TierRow({ label, items }) {
  const cols = items.length <= 2 ? 2 : items.length <= 3 ? 3 : items.length <= 4 ? 4 : 5
  return (
    <div className="mb-16">
      <motion.div
        variants={fadeUp}
        className="flex items-center gap-[18px] mb-8"
      >
        <span className="text-[11px] tracking-[.28em] uppercase text-[#c9a86a]">{label}</span>
        <div className="flex-1 h-px bg-[rgba(214,188,134,.14)]" />
      </motion.div>

      {/* Per-logo stagger grid */}
      <motion.div
        className={`logo-grid-dark cols-${cols}`}
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {items.map((partner) => (
          <motion.div
            key={partner.id}
            variants={scaleIn}
            whileHover={{ scale: 1.1, filter: 'grayscale(0) brightness(1.15)' }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="logo-cell-dark pressable"
          >
            {partner.logo_url ? (
              <a
                href={partner.website_url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full h-full"
              >
                <img
                  src={partner.logo_url}
                  alt={partner.name}
                  className="partner-logo-dark"
                />
              </a>
            ) : (
              <span className="text-[#8a8474] text-[13px] tracking-[.1em]">{partner.name}</span>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default function PartnersSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [sponsors, setSponsors] = useState([])
  const [partners, setPartners] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPartners() {
      const { data } = await supabase
        .from('partners')
        .select('*')
        .eq('is_active', true)
        .order('order', { ascending: true })
      if (data) {
        setSponsors(data.filter((p) => p.type === 'sponsor'))
        setPartners(data.filter((p) => p.type === 'partner'))
      }
      setLoading(false)
    }
    fetchPartners()
  }, [])

  if (loading) return null

  const hasContent = sponsors.length > 0 || partners.length > 0

  return (
    <section className="aei-section" style={{ background: '#0d0c09' }}>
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
            {language === 'fr' ? 'Ils nous soutiennent' : 'Our supporters'}
          </span>
          <h2
            className="display mt-3"
            style={{ fontSize: 'clamp(34px,4.4vw,60px)', color: '#f1ebdc' }}
          >
            {t('partners.title')}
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
          <p className="lead mt-4">{t('partners.subtitle')}</p>
        </motion.div>

        {hasContent ? (
          <div>
            {sponsors.length > 0 && (
              <TierRow label={t('partners.sponsors')} items={sponsors} />
            )}
            {partners.length > 0 && (
              <TierRow label={t('partners.partners')} items={partners} />
            )}
          </div>
        ) : (
          <div className="text-center py-12 text-[#8a8474] text-sm">
            {t('common.noData')}
          </div>
        )}
      </div>
    </section>
  )
}
