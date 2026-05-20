import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Newspaper, ArrowRight, Calendar } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { getLocalizedField, formatDate, truncate } from '../../lib/utils'
import { Button } from '../ui/button'

function NewsCard({ article, lang, index }) {
  const firstImage = article.news_images?.[0]

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="glass-card card-shine overflow-hidden group border border-white/10 hover:border-[#D4AF37]/20 transition-all duration-300"
    >
      {/* Image */}
      <div className="h-52 overflow-hidden bg-slate-100">
        {firstImage?.image_url ? (
          <img
            src={firstImage.image_url}
            alt={getLocalizedField(article, 'title', lang)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center">
            <Newspaper className="w-12 h-12 text-[#D4AF37]/30" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
          <Calendar className="w-3.5 h-3.5" />
          <time>{formatDate(article.published_at, lang === 'fr' ? 'fr-FR' : 'en-US')}</time>
        </div>
        <h3 className="font-bold text-slate-900 text-lg leading-tight mb-2 group-hover:text-[#D4AF37] transition-colors duration-200">
          {getLocalizedField(article, 'title', lang)}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed">
          {truncate(getLocalizedField(article, 'content', lang), 120)}
        </p>

        <div className="flex items-center gap-1.5 mt-5 text-[#D4AF37] text-sm font-semibold group">
          <span className="group-hover:underline">
            {lang === 'fr' ? 'Lire la suite' : 'Read more'}
          </span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.article>
  )
}

export default function NewsSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchNews() {
      const { data } = await supabase
        .from('news')
        .select('*, news_images(image_url, order)')
        .order('published_at', { ascending: false })
        .limit(3)
      if (data) {
        const sorted = data.map((n) => ({
          ...n,
          news_images: (n.news_images || []).sort((a, b) => a.order - b.order),
        }))
        setNews(sorted)
      }
      setLoading(false)
    }
    fetchNews()
  }, [])

  return (
    <section className="py-16 md:py-24 bg-[#F8FAFC]">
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
            <Newspaper className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">
              {language === 'fr' ? 'Actualités' : 'Latest News'}
            </span>
          </div>
          <h2 className="section-heading">{t('news.title')}</h2>
          <p className="section-subheading">{t('news.subtitle')}</p>
          <div className="gold-line mx-auto mt-6" />
        </motion.div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-80 bg-slate-200 rounded-2xl animate-pulse" />
            ))}
          </div>
        )}

        {!loading && news.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((article, i) => (
              <NewsCard key={article.id} article={article} lang={language} index={i} />
            ))}
          </div>
        )}

        {!loading && news.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <Newspaper className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>{t('news.noNews')}</p>
          </div>
        )}
      </div>
    </section>
  )
}
