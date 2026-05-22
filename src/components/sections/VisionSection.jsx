import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { getLocalizedField } from '../../lib/utils'
import { slideLeft, slideRight, fadeUp, goldLine } from '../../lib/animations'

function VisionIllustration() {
  return (
    <div
      className="relative w-full border border-[rgba(214,188,134,.14)] overflow-hidden"
      style={{ aspectRatio: '4/5', background: 'linear-gradient(180deg, #131108, #0d0c09)' }}
    >
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <pattern id="vg" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(241,235,220,.05)"/>
          </pattern>
          <radialGradient id="vgrad" cx="50%" cy="40%" r="65%">
            <stop offset="0%"   stopColor="rgba(201,168,106,.22)"/>
            <stop offset="60%"  stopColor="rgba(201,168,106,.04)"/>
            <stop offset="100%" stopColor="rgba(201,168,106,0)"/>
          </radialGradient>
        </defs>
        <rect width="400" height="500" fill="url(#vg)"/>
        <circle cx="200" cy="200" r="170" fill="url(#vgrad)"/>
        <g fill="none" stroke="rgba(201,168,106,.22)">
          <circle cx="200" cy="200" r="80"/>
          <circle cx="200" cy="200" r="120"/>
          <circle cx="200" cy="200" r="160"/>
        </g>
        <path d="M 60 350 A 160 160 0 0 1 340 350" fill="none" stroke="rgba(201,168,106,.55)" strokeWidth="1"/>
        <g transform="translate(200 200)" fill="#c9a86a">
          <path d="M0,-80 L15,-22 L70,-40 L36,8 L80,18 L36,28 L70,80 L15,32 L0,94 L-15,32 L-70,80 L-36,28 L-80,18 L-36,8 L-70,-40 L-15,-22 Z" opacity=".9"/>
          <circle r="5" fill="#0d0c09"/>
        </g>
        <g transform="translate(40 440)">
          <line x1="0" y1="0" x2="30" y2="0" stroke="#c9a86a"/>
          <text x="0" y="22" fill="#c9a86a" fontFamily="Manrope" fontSize="10" letterSpacing="3">VISION · MMXXVI</text>
        </g>
      </svg>
    </div>
  )
}

export default function VisionSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [vision, setVision] = useState(null)
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const rightParallax = useTransform(scrollYProgress, [0, 1], [20, -20])

  useEffect(() => {
    async function fetchVision() {
      const { data } = await supabase.from('vision_content').select('*').limit(1).single()
      if (data) setVision(data)
    }
    fetchVision()
  }, [])

  const pillars = language === 'fr'
    ? [
        { title: 'Excellence', text: 'Académique et professionnelle, au service du pays.' },
        { title: 'Innovation', text: 'Technologique et entrepreneuriale, moteur de croissance.' },
        { title: 'Impact', text: 'Social et durable, rayonnement international.' },
      ]
    : [
        { title: 'Excellence', text: 'Academic and professional, in service of the nation.' },
        { title: 'Innovation', text: 'Technological and entrepreneurial, engine of growth.' },
        { title: 'Impact', text: 'Social and sustainable, international influence.' },
      ]

  return (
    <section ref={sectionRef} className="aei-section" style={{ background: '#131108' }}>
      <div className="aei-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-16 lg:gap-24 items-start">

          {/* Left: text + pillars */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <span className="eyebrow mb-4 block">{t('vision.badge')}</span>
            <h2
              className="display mt-3 mb-6"
              style={{ fontSize: 'clamp(34px,4.4vw,60px)', color: '#f1ebdc' }}
            >
              {vision ? getLocalizedField(vision, 'title', language) : (language === 'fr' ? 'Notre Vision' : 'Our Vision')}
            </h2>
            {/* Gold animated underline */}
            <motion.span
              variants={goldLine}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="block h-px mb-6 origin-left"
              style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', maxWidth: '200px' }}
            />
            <p
              className="lead mb-10"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: 'clamp(18px,1.4vw,22px)', color: '#c9c3b3' }}
            >
              {vision
                ? getLocalizedField(vision, 'content', language)
                : (language === 'fr'
                    ? "Faire de l'Algérie un hub régional d'excellence et d'innovation technologique."
                    : "Making Algeria a regional hub for excellence and technological innovation.")}
            </p>

            {/* Pillars */}
            <div className="mt-9">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  whileHover={{ x: 8 }}
                  className="pillar relative pl-[2px] group"
                  style={{ transition: undefined }}
                >
                  {/* Gold left-border indicator that scales in on hover */}
                  <motion.span
                    initial={{ scaleY: 0 }}
                    whileHover={{ scaleY: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className="absolute left-0 top-0 bottom-0 w-[2px] origin-top"
                    style={{ background: '#D4AF37' }}
                    aria-hidden="true"
                  />
                  <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: illustration with parallax */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            style={{ y: rightParallax }}
          >
            {vision?.image_url ? (
              <div
                className="relative w-full border border-[rgba(214,188,134,.14)] overflow-hidden"
                style={{ aspectRatio: '4/5' }}
              >
                <img
                  src={vision.image_url}
                  alt={getLocalizedField(vision, 'title', language)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c09]/50 to-transparent" />
              </div>
            ) : (
              <VisionIllustration />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
