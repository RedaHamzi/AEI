import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Building2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'

function PartnerLogo({ partner }) {
  return (
    <div className="flex-shrink-0 w-36 h-20 mx-6 flex items-center justify-center glass-card px-4 py-3 group cursor-pointer">
      {partner.logo_url ? (
        <a href={partner.website_url || '#'} target="_blank" rel="noopener noreferrer">
          <img
            src={partner.logo_url}
            alt={partner.name}
            className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100 transition-all duration-300"
          />
        </a>
      ) : (
        <div className="text-slate-400 text-xs font-semibold text-center group-hover:text-[#D4AF37] transition-colors">
          {partner.name}
        </div>
      )}
    </div>
  )
}

function MarqueeRow({ items }) {
  return (
    <div className="relative overflow-hidden py-3">
      <div className="marquee-track flex items-center" style={{ width: 'max-content' }}>
        {[...items, ...items].map((partner, i) => (
          <PartnerLogo key={`${partner.id}-${i}`} partner={partner} />
        ))}
      </div>
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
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
    <section className="py-16 md:py-24 bg-white overflow-hidden">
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
            <Building2 className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">
              {language === 'fr' ? 'Ils nous font confiance' : 'They trust us'}
            </span>
          </div>
          <h2 className="section-heading">{t('partners.title')}</h2>
          <p className="section-subheading">{t('partners.subtitle')}</p>
          <div className="gold-line mx-auto mt-6" />
        </motion.div>

        {hasContent ? (
          <div className="space-y-10">
            {/* Sponsors row */}
            {sponsors.length > 0 && (
              <div>
                <div className="text-center mb-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400 bg-slate-100 px-4 py-1.5 rounded-full">
                    {t('partners.sponsors')}
                  </span>
                </div>
                {sponsors.length >= 3 ? (
                  <MarqueeRow items={sponsors} />
                ) : (
                  <div className="flex items-center justify-center gap-6 flex-wrap">
                    {sponsors.map((s) => <PartnerLogo key={s.id} partner={s} />)}
                  </div>
                )}
              </div>
            )}

            {/* Partners row */}
            {partners.length > 0 && (
              <div>
                <div className="text-center mb-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400 bg-slate-100 px-4 py-1.5 rounded-full">
                    {t('partners.partners')}
                  </span>
                </div>
                {partners.length >= 3 ? (
                  <MarqueeRow items={partners} />
                ) : (
                  <div className="flex items-center justify-center gap-6 flex-wrap">
                    {partners.map((p) => <PartnerLogo key={p.id} partner={p} />)}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Placeholder partners when no data */
          <div className="text-center py-8">
            <p className="text-slate-400 text-sm">{t('common.noData')}</p>
          </div>
        )}
      </div>
    </section>
  )
}
