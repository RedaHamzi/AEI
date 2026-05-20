import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Target, CheckCircle, Award } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { getLocalizedField } from '../../lib/utils'

export default function VisionSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [vision, setVision] = useState(null)

  useEffect(() => {
    async function fetchVision() {
      const { data } = await supabase.from('vision_content').select('*').limit(1).single()
      if (data) setVision(data)
    }
    fetchVision()
  }, [])

  const visionPoints = language === 'fr' 
    ? ['Excellence académique et professionnelle', 'Innovation technologique et entrepreneuriat', 'Impact social et développement durable', 'Rayonnement international de l\'Algérie']
    : ['Academic and professional excellence', 'Technological innovation and entrepreneurship', 'Social impact and sustainable development', 'Algeria\'s international influence']

  return (
    <section className="py-16 md:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full px-4 py-1.5 mb-6">
              <Target className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">
                {t('vision.badge')}
              </span>
            </div>

            <h2 className="section-heading mb-4">
              {vision ? getLocalizedField(vision, 'title', language) : (language === 'fr' ? 'Notre Vision' : 'Our Vision')}
            </h2>
            <div className="gold-line mb-6" />

            <p className="text-slate-600 text-lg leading-relaxed mb-8 font-serif italic">
              {vision
                ? getLocalizedField(vision, 'content', language)
                : (language === 'fr'
                    ? "Faire de l'Algérie un hub régional d'excellence et d'innovation technologique, en récompensant les acteurs qui façonnent l'avenir du pays."
                    : "Making Algeria a regional hub for excellence and technological innovation, by rewarding the actors who shape the future of the country."
                  )
              }
            </p>

            {/* Vision points */}
            <ul className="space-y-3">
              {visionPoints.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Image / Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {vision?.image_url ? (
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={vision.image_url}
                  alt={getLocalizedField(vision, 'title', language)}
                  className="w-full h-80 lg:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 to-transparent" />
              </div>
            ) : (
              /* Abstract visual when no image */
              <div className="relative h-80 lg:h-[480px] rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] to-[#1E293B]" />
                {/* Decorative elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-48 h-48 rounded-full border-2 border-[#D4AF37]/30"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute w-36 h-36 rounded-full border border-[#D4AF37]/50"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute w-24 h-24 rounded-full bg-[#D4AF37]/10"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <Award className="w-10 h-10 text-[#D4AF37]" />
                    </div>
                  </motion.div>
                </div>
                {/* Gold accent lines */}
                <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#D4AF37]/20 to-transparent" />
                <div className="absolute left-0 top-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
              </div>
            )}

            {/* Decorative card overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-[#D4AF37]/20"
            >
              <div className="text-3xl font-bold text-[#D4AF37]">2025</div>
              <div className="text-slate-600 text-sm mt-1">
                {language === 'fr' ? '1ère Édition' : '1st Edition'}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
