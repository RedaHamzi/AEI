import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Award, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'

const GeometricBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large rotating circles */}
      <motion.div
        className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full border border-[#D4AF37]/8"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute -top-10 -right-10 w-[400px] h-[400px] rounded-full border border-[#D4AF37]/12"
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute bottom-10 -left-20 w-[450px] h-[450px] rounded-full border border-[#D4AF37]/6"
        animate={{ rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-[#D4AF37]/5"
        animate={{ rotate: -360 }}
        transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
      />

      {/* Elegant intersecting lines */}
      <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent" />
      <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />
      <div className="absolute left-1/3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/10 to-transparent" />
      <div className="absolute right-1/3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/8 to-transparent" />

      {/* Animated particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#D4AF37]/40"
          style={{
            left: `${10 + (i * 7.5)}%`,
            top: `${15 + (i % 4) * 20}%`,
          }}
          animate={{ 
            opacity: [0.2, 0.8, 0.2], 
            scale: [1, 2, 1],
            y: [0, -20, 0]
          }}
          transition={{ 
            duration: 3 + i * 0.4, 
            repeat: Infinity, 
            delay: i * 0.5,
            ease: 'easeInOut'
          }}
        />
      ))}

      {/* Large gradient orbs */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full bg-[#D4AF37]/4 blur-[100px]" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#D4AF37]/3 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#1a2547]/50 blur-[80px]" />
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
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Award badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 bg-[#D4AF37]/10 border border-[#D4AF37]/25 rounded-full px-6 py-2.5 mb-10 backdrop-blur-sm"
        >
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-[#D4AF37] text-sm font-semibold tracking-wider uppercase">
            {language === 'fr' ? 'Édition 2025' : '2025 Edition'}
          </span>
          <Award className="w-4 h-4 text-[#D4AF37]" />
        </motion.div>

        {/* Title with luxury styling */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.9] tracking-tight mb-8"
        >
          {heroTitle.split(' - ').map((part, i) => (
            <React.Fragment key={i}>
              {i === 0 ? (
                <span className="gold-text block">{part}</span>
              ) : (
                <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-4 text-white/80 font-light tracking-wide">
                  {part}
                </span>
              )}
            </React.Fragment>
          ))}
        </motion.h1>

        {/* Subtitle with elegant serif font */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl text-slate-300/80 max-w-2xl mx-auto mb-12 leading-relaxed font-elegant italic"
        >
          {heroSubtitle}
        </motion.p>

        {/* Luxury gold divider with diamond */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative w-32 h-px mx-auto mb-12"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#D4AF37] rotate-45" />
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Button
            size="lg"
            onClick={scrollToApply}
            className="bg-gradient-to-r from-[#B8960C] via-[#D4AF37] to-[#E8CE6A] text-slate-900 hover:from-[#D4AF37] hover:via-[#E8CE6A] hover:to-[#D4AF37] font-bold rounded-full px-10 py-4 text-base shadow-2xl shadow-[#D4AF37]/25 hover:scale-105 hover:shadow-[#D4AF37]/40 transition-all duration-300 border border-[#E8CE6A]/30"
          >
            {t('hero.cta')}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/60 rounded-full px-10 py-4 text-base backdrop-blur-sm transition-all duration-300"
          >
            {t('hero.scroll')}
          </Button>
        </motion.div>

        {/* Stats with luxury styling */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="grid grid-cols-3 gap-8 mt-24 max-w-lg mx-auto"
        >
          {[
            { number: '10+', label: language === 'fr' ? 'Catégories' : 'Categories' },
            { number: '500+', label: language === 'fr' ? 'Candidatures' : 'Applications' },
            { number: '50+', label: language === 'fr' ? 'Jurés' : 'Jury Members' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 + i * 0.15 }}
              className="text-center relative"
            >
              <div className="text-3xl sm:text-4xl font-bold gold-text-simple tracking-tight">{stat.number}</div>
              <div className="text-slate-400/80 text-xs sm:text-sm mt-1.5 uppercase tracking-wider font-light">{stat.label}</div>
              {i < 2 && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-8 bg-gradient-to-b from-transparent via-[#D4AF37]/20 to-transparent hidden sm:block" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hover:text-[#D4AF37] transition-colors duration-300 flex flex-col items-center gap-3"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-light">{t('hero.scroll')}</span>
        <ChevronDown className="w-4 h-4" />
      </motion.button>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1a] to-transparent pointer-events-none" />
    </section>
  )
}
