import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { getLocalizedField } from '../../lib/utils'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import { Button } from '../ui/button'
import { fadeUp, scaleIn, stagger, goldLine, cardHover, cardHoverTransition } from '../../lib/animations'

function StarSVG({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path fill="currentColor" d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z" />
    </svg>
  )
}

function CategoryCard({ category, lang, onClick }) {
  return (
    <motion.button
      variants={scaleIn}
      whileHover={cardHover}
      whileTap={{ scale: 0.97 }}
      transition={cardHoverTransition}
      onClick={onClick}
      className="cat-card text-left relative"
      style={{ position: 'relative' }}
    >
      {/* Gold shimmer border overlay on hover */}
      <motion.span
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ border: '1.5px solid #D4AF37', borderRadius: 'inherit' }}
        aria-hidden="true"
      />
      <span className="num">0{category._idx + 1}</span>
      <StarSVG className="cat-star" />
      <h3>{getLocalizedField(category, 'name', lang)}</h3>
      <p>{getLocalizedField(category, 'description', lang)}</p>
      <div className="footer-row">
        <span>{lang === 'fr' ? 'En savoir plus' : 'Learn more'}</span>
        <ArrowRight className="go w-4 h-4" />
      </div>
    </motion.button>
  )
}

export default function CategoriesSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCategories() {
      const { data } = await supabase
        .from('award_categories')
        .select('*')
        .order('is_featured', { ascending: false })
        .order('order', { ascending: true })
      if (data) setCategories(data)
      setLoading(false)
    }
    fetchCategories()
  }, [])

  const scrollToApply = () => {
    setSelectedCategory(null)
    setTimeout(() => {
      document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <section
      id="categories"
      className="aei-section"
      style={{ background: '#0d0c09' }}
    >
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
            {language === 'fr' ? 'Les Prix' : 'The Awards'}
          </span>
          <h2
            className="display mt-3"
            style={{ fontSize: 'clamp(34px,4.4vw,60px)', color: '#f1ebdc' }}
          >
            {t('categories.title')}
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
          <p className="lead mt-4">{t('categories.subtitle')}</p>
        </motion.div>

        {/* Loading skeleton */}
        {loading && (
          <div className="cats-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="cat-card opacity-40" style={{ minHeight: 280 }}>
                <div className="w-12 h-3 bg-[rgba(214,188,134,.1)] rounded mb-7" />
                <div className="w-3/4 h-6 bg-[rgba(214,188,134,.1)] rounded mb-3" />
                <div className="w-full h-3 bg-[rgba(214,188,134,.06)] rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Categories grid — stagger container */}
        {!loading && categories.length > 0 && (
          <motion.div
            className="cats-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.id}
                category={{ ...cat, _idx: i }}
                lang={language}
                onClick={() => setSelectedCategory(cat)}
              />
            ))}
          </motion.div>
        )}

        {!loading && categories.length === 0 && (
          <div className="text-center py-20 text-[#8a8474]">
            <p>{t('common.noData')}</p>
          </div>
        )}
      </div>

      {/* Category detail modal */}
      <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
        <DialogContent className="max-w-lg">
          {selectedCategory && (
            <>
              <DialogHeader>
                <StarSVG className="w-9 h-9 text-[#c9a86a] mb-5" />
                <p
                  className="text-[#c9a86a] text-[13px] tracking-[.04em] mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}
                >
                  {categories.indexOf(selectedCategory) >= 0
                    ? `0${categories.indexOf(selectedCategory) + 1}`
                    : ''}
                </p>
                <DialogTitle>
                  {getLocalizedField(selectedCategory, 'name', language)}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <p className="text-[#c9c3b3] text-[15.5px] leading-relaxed">
                  {getLocalizedField(selectedCategory, 'description', language)}
                </p>
                <span
                  className="inline-flex mt-4 px-3 py-1.5 border border-[rgba(214,188,134,.28)] rounded-full text-[10px] tracking-[.22em] uppercase text-[#c9a86a]"
                >
                  {language === 'fr' ? 'Catégorie' : 'Category'}
                </span>
              </div>
              <div className="flex gap-3 mt-6">
                <Button onClick={scrollToApply} className="flex-1">
                  {t('categories.modal.apply')}
                </Button>
                <Button variant="outline" onClick={() => setSelectedCategory(null)}>
                  {t('categories.modal.close')}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
