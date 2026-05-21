import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Award, ArrowRight, Sparkles } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { getLocalizedField } from '../../lib/utils'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog'
import { Button } from '../ui/button'

function CategoryCard({ category, lang, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
      onClick={onClick}
      className="glass-card card-shine p-7 cursor-pointer group border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(212,175,55,0.12)]"
    >
      {/* Icon container with glow effect */}
      <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 flex items-center justify-center mb-6 group-hover:from-[#D4AF37]/20 group-hover:to-[#D4AF37]/10 transition-all duration-500">
        {category.icon_url ? (
          <img src={category.icon_url} alt="" className="w-8 h-8 object-contain" />
        ) : (
          <Award className="w-7 h-7 text-[#D4AF37]" />
        )}
        <div className="absolute inset-0 rounded-2xl border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/20 transition-all duration-500" />
      </div>

      {/* Featured badge */}
      {category.is_featured && (
        <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#D4AF37]/10 to-[#E8CE6A]/10 text-[#D4AF37] text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-[#D4AF37]/20">
          <Sparkles className="w-3 h-3" />
          {lang === 'fr' ? 'Vedette' : 'Featured'}
        </span>
      )}

      <h3 className="font-bold text-slate-900 text-lg mb-2.5 group-hover:text-[#D4AF37] transition-colors duration-300 font-display">
        {getLocalizedField(category, 'name', lang)}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 font-light">
        {getLocalizedField(category, 'description', lang)}
      </p>

      <div className="flex items-center gap-1.5 mt-5 text-[#D4AF37] text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <span>{lang === 'fr' ? 'En savoir plus' : 'Learn more'}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
      </div>
    </motion.div>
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
    <section id="categories" className="py-20 md:py-28 relative overflow-hidden bg-white">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />
      <div className="absolute top-40 right-0 w-[500px] h-[500px] rounded-full bg-[#D4AF37]/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-40 left-0 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-badge">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span className="section-badge-text">
              {language === 'fr' ? 'Les Prix' : 'The Awards'}
            </span>
          </div>
          <h2 className="section-heading">{t('categories.title')}</h2>
          <p className="section-subheading">{t('categories.subtitle')}</p>
          <div className="gold-line mx-auto mt-6" />
        </motion.div>

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-52 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl animate-pulse border border-slate-100" />
            ))}
          </div>
        )}

        {/* Categories grid */}
        {!loading && categories.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.id}
                category={cat}
                lang={language}
                onClick={() => setSelectedCategory(cat)}
                index={i}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && categories.length === 0 && (
          <div className="text-center py-24 text-slate-400">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-5">
              <Award className="w-10 h-10 opacity-30" />
            </div>
            <p className="text-lg">{t('common.noData')}</p>
          </div>
        )}
      </div>

      {/* Category detail modal */}
      <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
        <DialogContent className="max-w-lg border border-[#D4AF37]/10">
          {selectedCategory && (
            <>
              <DialogHeader>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 flex items-center justify-center mb-5 border border-[#D4AF37]/10">
                  {selectedCategory.icon_url ? (
                    <img src={selectedCategory.icon_url} alt="" className="w-8 h-8 object-contain" />
                  ) : (
                    <Award className="w-7 h-7 text-[#D4AF37]" />
                  )}
                </div>
                <DialogTitle className="text-2xl font-display">
                  {getLocalizedField(selectedCategory, 'name', language)}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <div className="w-12 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#E8CE6A] rounded-full mb-5" />
                <DialogDescription className="text-slate-600 leading-relaxed text-base">
                  {getLocalizedField(selectedCategory, 'description', language)}
                </DialogDescription>
              </div>
              <div className="flex gap-3 mt-8">
                <Button onClick={scrollToApply} className="flex-1 btn-gold">
                  {t('categories.modal.apply')}
                </Button>
                <Button variant="outline" onClick={() => setSelectedCategory(null)} className="border-slate-200 hover:border-[#D4AF37]/30 hover:text-[#D4AF37]">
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
