import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Building2, Crown } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'

function PartnerLogo({ partner }) {
  return (
    <div className="flex-shrink-0 w-40 h-24 mx-6 flex items-center justify-center glass-card px-5 py-4 group cursor-pointer hover:border-[#D4AF37]/20 transition-all duration-500 hover:shadow-lg hover:shadow-[#D4AF37]/5">
      {partner.logo_url ? (
        <a href={partner.website_url || '#'} target="_blank" rel="noopener noreferrer" className="w-full h-full flex items-center justify-center">
          <img
            src={partner.logo_url}
            alt={partner.name}
            className="max-h-14 max-w-full object-contain filter grayscale group-hover:grayscale-0 opacity-50 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
          />
        </a>
      ) : (
        <div className="text-slate-400 text-xs font-semibold text-center group-hover:text-[#D4AF37] transition-colors duration-300">
          {partner.name}
        </div>
      )}
    </div>
  )
}

function MarqueeRow({ items }) {
  return (
    <div className="relative overflow-hidden py-4">
      <div className="marquee-track flex items-center" style={{ width: 'max-content' }}>
        {[...items, ...items].map((partner, i) => (
          <PartnerLogo key={`${partner.id}-${i}`} partner={partner} />
        ))}
      </div>
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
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
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-badge">
            <Building2 className="w-4 h-4 text-[#D4AF37]" />
            <span className="section-badge-text">
              {language === 'fr' ? 'Ils nous font confiance' : 'They trust us'}
            </span>
          </div>
          <h2 className="section-heading">{t('partners.title')}</h2>
          <p className="section-subheading">{t('partners.subtitle')}</p>
          <div className="gold-line mx-auto mt-6" />
        </motion.div>

        {hasContent ? (
          <div className="space-y-12">
            {/* Sponsors row */}
            {sponsors.length > 0 && (
              <div>
                <div className="text-center mb-6">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 px-5 py-2 rounded-full border border-[#D4AF37]/10">
                    <Crown className="w-3.5 h-3.5" />
                    {t('partners.sponsors')}
                  </span>
                </div>
                {sponsors.length >= 3 ? (
                  <MarqueeRow items={sponsors} />
                ) : (
                  <div className="flex items-center justify-center gap-8 flex-wrap">
                    {sponsors.map((s) => <PartnerLogo key={s.id} partner={s} />)}
                  </div>
                )}
              </div>
            )}

            {/* Partners row */}
            {partners.length > 0 && (
              <div>
                <div className="text-center mb-6">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-50 px-5 py-2 rounded-full border border-slate-100">
                    <Building2 className="w-3.5 h-3.5" />
                    {t('partners.partners')}
                  </span>
                </div>
                {partners.length >= 3 ? (
                  <MarqueeRow items={partners} />
                ) : (
                  <div className="flex items-center justify-center gap-8 flex-wrap">
                    {partners.map((p) => <PartnerLogo key={p.id} partner={p} />)}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Placeholder when no data */
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-slate-400 text-sm">{t('common.noData')}</p>
          </div>
        )}
      </div>
    </section>
  )
}
