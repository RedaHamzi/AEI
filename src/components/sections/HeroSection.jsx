import React, { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { stagger, fadeUp } from '../../lib/animations'

function StarSVG({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z" opacity=".95"/>
        <circle cx="50" cy="50" r="6" fill="#0d0c09"/>
        <circle cx="50" cy="50" r="2.5" fill="#c9a86a"/>
      </g>
    </svg>
  )
}

function Medallion() {
  return (
    <div className="medallion" aria-hidden="true">
      <div className="rot">
        <svg viewBox="0 0 400 400">
          <defs>
            <path id="circlePath" d="M 200,200 m -160,0 a 160,160 0 1,1 320,0 a 160,160 0 1,1 -320,0"/>
          </defs>
          <text fill="#c9a86a" fontFamily="Manrope" fontSize="11" letterSpacing="6">
            <textPath href="#circlePath">ALGERIA EXCELLENCE &amp; INNOVATION AWARDS  ·  ÉDITION I  ·  ALGER 2026  ·  </textPath>
          </text>
        </svg>
      </div>
      <div className="ring" />
      <div className="ring r2" />
      <div className="ring r3" />
      <div className="center">
        <span className="year">MMXXVI</span>
        <StarSVG className="star" />
        <span className="label">PRIX · EXCELLENCE · INNOVATION</span>
      </div>
    </div>
  )
}

// Word-by-word animated headline
function WordReveal({ text, style, className }) {
  const words = text.split(' ')
  return (
    <motion.span
      variants={stagger}
      initial="hidden"
      animate="visible"
      className={className}
      style={{ display: 'inline', ...style }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={fadeUp}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}

const statVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.6 + i * 0.14, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function HeroSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [settings, setSettings] = useState({})
  const [medallionFloating, setMedallionFloating] = useState(false)

  const { scrollY } = useScroll()
  const blobTopY   = useTransform(scrollY, [0, 600], [0, -80])
  const blobBotY   = useTransform(scrollY, [0, 600], [0, 60])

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
    (language === 'fr' ? 'Algérie Excellence & Innovation' : 'Algeria Excellence & Innovation')
  const heroSubtitle = settings[`hero_subtitle_${language}`] ||
    (language === 'fr'
      ? "Célébrons l'excellence et l'innovation algérienne"
      : 'Celebrating Algerian excellence and innovation')

  const scrollToApply = () => {
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
  }

  const stats = [
    { num: '10+', label: language === 'fr' ? 'Catégories' : 'Categories' },
    { num: '500+', label: language === 'fr' ? 'Candidatures' : 'Applications' },
    { num: '50+', label: language === 'fr' ? 'Jurés' : 'Jury Members' },
  ]

  return (
    <section className="relative overflow-hidden" style={{ isolation: 'isolate' }}>
      {/* Background with parallax blobs */}
      <div className="absolute inset-0 z-[-1] overflow-hidden" aria-hidden="true">
        <motion.div
          style={{
            y: blobTopY,
            position: 'absolute',
            width: '900px',
            height: '900px',
            right: '-260px',
            top: '-340px',
            background: 'radial-gradient(closest-side, rgba(201,168,106,.18), rgba(201,168,106,.06) 40%, transparent 70%)',
            filter: 'blur(10px)',
          }}
        />
        <motion.div
          style={{
            y: blobBotY,
            position: 'absolute',
            width: '700px',
            height: '700px',
            left: '-240px',
            bottom: '-280px',
            background: 'radial-gradient(closest-side, rgba(120,100,60,.18), transparent 70%)',
          }}
        />
        <div className="hero-grid-bg" />
        {/* Animated lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[.16]"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[
            "M-20 600 Q 200 500 400 540 T 800 480 T 1220 420",
            "M-20 660 Q 200 580 400 600 T 800 540 T 1220 500",
            "M-20 720 Q 200 660 400 660 T 800 600 T 1220 580",
            "M-20 540 Q 200 420 400 480 T 800 420 T 1220 340",
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="#c9a86a"
              strokeWidth="1"
              fill="none"
              strokeDasharray="600"
              strokeDashoffset="600"
              style={{
                animation: `dash 8s cubic-bezier(.2,.7,.2,1) forwards infinite`,
                animationDelay: `${i * 1.2}s`,
              }}
            />
          ))}
          <style>{`
            @keyframes dash {
              0%   { stroke-dashoffset: 600; opacity: 1; }
              40%  { stroke-dashoffset: 0;   opacity: .7; }
              100% { stroke-dashoffset: -600; opacity: 0; }
            }
          `}</style>
        </svg>
      </div>

      {/* Inner */}
      <div
        className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,56px)]"
        style={{ padding: 'clamp(80px,12vw,160px) clamp(20px,4vw,56px) clamp(80px,10vw,140px)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-14 lg:gap-20 items-center">

          {/* Left: text content */}
          <div>
            {/* Edition tag */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="edition-tag mb-7"
            >
              <span className="dot" />
              {language === 'fr' ? 'Édition 2026 · Alger' : '2026 Edition · Algiers'}
            </motion.div>

            {/* Title — word-by-word reveal */}
            <h1
              className="display mt-0 mb-6"
              style={{ fontSize: 'clamp(46px, 8vw, 112px)', letterSpacing: '-.02em', lineHeight: .98, fontFamily: "'Cormorant Garamond', serif" }}
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                style={{ fontStyle: 'italic', color: '#e3c98e', fontWeight: 500, display: 'inline-block' }}
              >
                {heroTitle.split(' ')[0]}
              </motion.span>
              {' '}
              <span className="inline-block w-[.18em] h-[.14em] rounded-full bg-[#c9a86a] translate-y-[-0.36em] mx-[.12em]" aria-hidden="true" />
              {' '}
              <WordReveal
                text={heroTitle.split(' ').slice(1).join(' ')}
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              />
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="lead mb-10"
              style={{ fontSize: 'clamp(17px,1.4vw,20px)', maxWidth: '56ch', margin: '0 0 40px' }}
            >
              {heroSubtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-[14px]"
            >
              <motion.button
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                onClick={scrollToApply}
                className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[.12em] uppercase px-[22px] py-[14px] rounded-full bg-[#c9a86a] text-[#0d0c09] border border-transparent"
              >
                {t('hero.cta')}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[.12em] uppercase px-[22px] py-[14px] rounded-full bg-transparent text-[#f1ebdc] border border-[rgba(214,188,134,.28)]"
              >
                {t('hero.scroll')}
              </motion.button>
            </motion.div>

            {/* Stats — stagger group */}
            <div className="mt-14 pt-8 border-t border-[rgba(214,188,134,.14)] grid grid-cols-3 gap-8 max-w-[540px]">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  custom={i}
                  variants={statVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <div
                    className="text-[#e3c98e] leading-none tracking-tight"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(28px,3vw,40px)', letterSpacing: '-.02em' }}
                  >
                    {s.num}
                  </div>
                  <div className="mt-2 text-[10px] tracking-[.26em] uppercase text-[#8a8474]">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Medallion — entrance then float loop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={medallionFloating
              ? { opacity: 1, scale: 1, y: [0, -12, 0] }
              : { opacity: 1, scale: 1 }}
            transition={medallionFloating
              ? { y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }
              : { duration: 1.2, delay: 0.2 }}
            onAnimationComplete={() => {
              if (!medallionFloating) setMedallionFloating(true)
            }}
            className="hidden lg:flex justify-end"
          >
            <Medallion />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
