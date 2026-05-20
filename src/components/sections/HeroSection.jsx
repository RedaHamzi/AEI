import React, { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Award } from 'lucide-react'
import { Button } from '../ui/button'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'

const GeometricBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large circles */}
      <motion.div
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full border border-[#D4AF37]/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute -top-10 -right-10 w-72 h-72 rounded-full border border-[#D4AF37]/15"
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute bottom-20 -left-20 w-80 h-80 rounded-full border border-[#D4AF37]/8"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      />
      {/* Gold lines */}
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />
      {/* Vertical lines */}
      <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/15 to-transparent" />
      <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/10 to-transparent" />
      {/* Dots */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-[#D4AF37]/30"
          style={{
            left: `${15 + (i * 11)}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.5, 1] }}
          transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
      {/* Large gradient orbs */}
      <div className="absolute top-0 right-1/3 w-[500px] h-[500px] rounded-full bg-[#D4AF37]/5 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/5 blur-3xl" />
    </div>
  )
}

export default function HeroSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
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

  const heroTitle = settings[`hero_title_${language}`] || 
    (language === 'fr' ? 'AEI Awards - Algérie Excellence & Innovation' : 'AEI Awards - Algeria Excellence & Innovation')
  const heroSubtitle = settings[`hero_subtitle_${language}`] || 
    (language === 'fr' ? "Célébrons l'excellence et l'innovation algérienne" : 'Celebrating Algerian excellence and innovation')

  const scrollToApply = () => {
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center hero-bg overflow-hidden">
      <GeometricBackground />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-12">
        {/* Award badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-5 py-2 mb-8"
        >
          <Award className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-[#D4AF37] text-sm font-semibold tracking-wider uppercase">
            {language === 'fr' ? 'Édition 2025' : '2025 Edition'}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6"
        >
          {heroTitle.split(' - ').map((part, i) => (
            <React.Fragment key={i}>
              {i === 0 ? (
                <span className="gold-text">{part}</span>
              ) : (
                <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-2 text-white/90">
                  {part}
                </span>
              )}
            </React.Fragment>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-serif italic"
        >
          {heroSubtitle}
        </motion.p>

        {/* Gold divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-24 h-0.5 bg-[#D4AF37] mx-auto mb-10 rounded-full"
        />

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={scrollToApply}
            className="bg-[#D4AF37] text-slate-900 hover:bg-[#B8960C] font-bold rounded-full px-8 py-3 text-base shadow-2xl shadow-[#D4AF37]/30 hover:scale-105 transition-all duration-200"
          >
            {t('hero.cta')}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 rounded-full px-8 py-3 text-base backdrop-blur-sm"
          >
            {t('hero.scroll')}
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid grid-cols-3 gap-8 mt-20 max-w-lg mx-auto"
        >
          {[
            { number: '10+', label: language === 'fr' ? 'Catégories' : 'Categories' },
            { number: '500+', label: language === 'fr' ? 'Candidatures' : 'Applications' },
            { number: '50+', label: language === 'fr' ? 'Jurés' : 'Jury Members' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-[#D4AF37]">{stat.number}</div>
              <div className="text-slate-400 text-xs sm:text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-[#D4AF37] transition-colors duration-200 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs uppercase tracking-widest">{t('hero.scroll')}</span>
        <ChevronDown className="w-5 h-5" />
      </motion.button>
    </section>
  )
}
