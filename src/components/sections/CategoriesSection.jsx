import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Award, ArrowRight, X } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { getLocalizedField } from '../../lib/utils'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog'
import { Button } from '../ui/button'

const categoryIcons = ['trophy', 'star', 'zap', 'globe', 'leaf', 'cpu', 'heart', 'building']

function CategoryCard({ category, lang, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onClick={onClick}
      className="glass-card card-shine p-6 cursor-pointer group border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/10"
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/20 transition-colors duration-300">
        {category.icon_url ? (
          <img src={category.icon_url} alt="" className="w-8 h-8 object-contain" />
        ) : (
          <Award className="w-7 h-7 text-[#D4AF37]" />
        )}
      </div>

      {/* Featured badge */}
      {category.is_featured && (
        <span className="inline-block bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold px-2.5 py-0.5 rounded-full mb-3 border border-[#D4AF37]/20">
          {lang === 'fr' ? 'Vedette' : 'Featured'}
        </span>
      )}

      <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-[#D4AF37] transition-colors duration-200">
        {getLocalizedField(category, 'name', lang)}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
        {getLocalizedField(category, 'description', lang)}
      </p>

      <div className="flex items-center gap-1.5 mt-4 text-[#D4AF37] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <span>{lang === 'fr' ? 'En savoir plus' : 'Learn more'}</span>
        <ArrowRight className="w-4 h-4" />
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
    <section id="categories" className="py-16 md:py-24 bg-white">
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
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">
              {language === 'fr' ? 'Les Prix' : 'The Awards'}
            </span>
          </div>
          <h2 className="section-heading">{t('categories.title')}</h2>
          <p className="section-subheading">{t('categories.subtitle')}</p>
          <div className="gold-line mx-auto mt-6" />
        </motion.div>

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-slate-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        )}

        {/* Categories grid */}
        {!loading && categories.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
          <div className="text-center py-20 text-slate-400">
            <Award className="w-12 h-12 mx-auto mb-4 opacity-30" />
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
                <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-4">
                  {selectedCategory.icon_url ? (
                    <img src={selectedCategory.icon_url} alt="" className="w-8 h-8 object-contain" />
                  ) : (
                    <Award className="w-7 h-7 text-[#D4AF37]" />
                  )}
                </div>
                <DialogTitle className="text-2xl">
                  {getLocalizedField(selectedCategory, 'name', language)}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <div className="w-12 h-0.5 bg-[#D4AF37] rounded-full mb-4" />
                <p className="text-slate-600 leading-relaxed">
                  {getLocalizedField(selectedCategory, 'description', language)}
                </p>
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
