import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Target, CheckCircle, Award, Diamond } from 'lucide-react'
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
    <section className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-b from-[#FAFBFD] to-white">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-badge mb-6">
              <Target className="w-4 h-4 text-[#D4AF37]" />
              <span className="section-badge-text">
                {t('vision.badge')}
              </span>
            </div>

            <h2 className="section-heading mb-5">
              {vision ? getLocalizedField(vision, 'title', language) : (language === 'fr' ? 'Notre Vision' : 'Our Vision')}
            </h2>
            <div className="gold-line mb-8" />

            <p className="text-slate-600 text-lg leading-relaxed mb-10 font-elegant italic text-xl">
              {vision
                ? getLocalizedField(vision, 'content', language)
                : (language === 'fr'
                    ? "Faire de l'Algérie un hub régional d'excellence et d'innovation technologique, en récompensant les acteurs qui façonnent l'avenir du pays."
                    : "Making Algeria a regional hub for excellence and technological innovation, by rewarding the actors who shape the future of the country."
                  )
              }
            </p>

            {/* Vision points with luxury styling */}
            <ul className="space-y-4">
              {visionPoints.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 flex items-center justify-center flex-shrink-0 border border-[#D4AF37]/15 group-hover:border-[#D4AF37]/40 transition-colors duration-300">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <span className="text-slate-700 font-medium group-hover:text-slate-900 transition-colors duration-300">{point}</span>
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
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/10">
                <img
                  src={vision.image_url}
                  alt={getLocalizedField(vision, 'title', language)}
                  className="w-full h-80 lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
              </div>
            ) : (
              /* Abstract luxury visual when no image */
              <div className="relative h-80 lg:h-[500px] rounded-3xl overflow-hidden border border-[#D4AF37]/10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1a] via-[#0F172A] to-[#1a1f3a]" />
                {/* Decorative elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-56 h-56 rounded-full border border-[#D4AF37]/20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute w-40 h-40 rounded-full border border-[#D4AF37]/30"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute w-28 h-28 rounded-full bg-[#D4AF37]/10 flex items-center justify-center"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Award className="w-12 h-12 text-[#D4AF37]" />
                  </motion.div>
                </div>
                {/* Gold accent lines */}
                <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#D4AF37]/15 to-transparent" />
                <div className="absolute left-0 top-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent" />
                {/* Corner accents */}
                <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-[#D4AF37]/20 rounded-tl-lg" />
                <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-[#D4AF37]/20 rounded-br-lg" />
              </div>
            )}

            {/* Decorative card overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-2xl border border-[#D4AF37]/15"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                  <Diamond className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-2xl font-bold gold-text-simple">2025</div>
                  <div className="text-slate-500 text-sm font-medium">
                    {language === 'fr' ? '1ère Édition' : '1st Edition'}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
