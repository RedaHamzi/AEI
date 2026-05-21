import React, { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Newspaper, ArrowRight, Calendar, ChevronLeft, ChevronRight, X, ImageIcon } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { getLocalizedField, formatDate, truncate } from '../../lib/utils'
import { Button } from '../ui/button'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

function NewsModal({ article, lang, onClose }) {
  if (!article) return null

  const images = article.news_images || []

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-gold/10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200 shadow-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:scale-110 transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero image */}
          {images.length > 0 ? (
            <div className="relative h-64 sm:h-80 overflow-hidden rounded-t-3xl">
              <img
                src={images[0].image_url}
                alt={getLocalizedField(article, 'title', lang)}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              {/* Gold accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            </div>
          ) : (
            <div className="relative h-48 bg-gradient-to-br from-[#0F172A] to-[#1E293B] rounded-t-3xl flex items-center justify-center">
              <Newspaper className="w-16 h-16 text-[#D4AF37]/30" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            </div>
          )}

          {/* Content */}
          <div className="p-8 sm:p-10">
            {/* Date badge */}
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full px-4 py-1.5 mb-5">
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              <time className="text-[#D4AF37] text-xs font-semibold">
                {formatDate(article.published_at, lang === 'fr' ? 'fr-FR' : 'en-US')}
              </time>
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-6 font-display">
              {getLocalizedField(article, 'title', lang)}
            </h2>

            {/* Gold divider */}
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#E8CE6A] rounded-full mb-6" />

            {/* Full content */}
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 leading-relaxed text-base whitespace-pre-line">
                {getLocalizedField(article, 'content', lang)}
              </p>
            </div>

            {/* Additional images gallery */}
            {images.length > 1 && (
              <div className="mt-8">
                <div className="flex items-center gap-2 mb-4">
                  <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-sm font-semibold text-slate-700">
                    {lang === 'fr' ? 'Galerie' : 'Gallery'}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.slice(1).map((img, idx) => (
                    <div key={idx} className="aspect-video rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
                      <img
                        src={img.image_url}
                        alt={getLocalizedField(img, 'caption', lang) || ''}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function NewsCard({ article, lang, index, onClick }) {
  const firstImage = article.news_images?.[0]

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="glass-card card-shine overflow-hidden group border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:shadow-[#D4AF37]/10 h-full flex flex-col"
    >
      {/* Image */}
      <div className="h-56 overflow-hidden bg-slate-100 relative">
        {firstImage?.image_url ? (
          <>
            <img
              src={firstImage.image_url}
              alt={getLocalizedField(article, 'title', lang)}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#1E293B] flex items-center justify-center">
            <Newspaper className="w-12 h-12 text-[#D4AF37]/30" />
          </div>
        )}
        {/* Gold corner accent */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#D4AF37]/20 to-transparent transform translate-x-8 -translate-y-8 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
          <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
          <time className="font-medium">{formatDate(article.published_at, lang === 'fr' ? 'fr-FR' : 'en-US')}</time>
        </div>
        <h3 className="font-bold text-slate-900 text-lg leading-tight mb-3 group-hover:text-[#D4AF37] transition-colors duration-300 font-display">
          {getLocalizedField(article, 'title', lang)}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed flex-1">
          {truncate(getLocalizedField(article, 'content', lang), 120)}
        </p>

        <div className="flex items-center gap-1.5 mt-5 text-[#D4AF37] text-sm font-semibold">
          <span className="relative">
            {lang === 'fr' ? 'Lire la suite' : 'Read more'}
            <span className="absolute bottom-0 left-0 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
          </span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
        </div>
      </div>
    </motion.article>
  )
}

function NewsCarousel({ news, lang, onCardClick }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true, 
      align: 'start',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
    },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  )
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <div className="relative">
      {/* Carousel container */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {news.map((article, i) => (
            <div
              key={article.id}
              className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <NewsCard
                article={article}
                lang={lang}
                index={i}
                onClick={() => onCardClick(article)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        className="absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border-2 border-[#D4AF37]/30 shadow-xl flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white hover:border-[#D4AF37] transition-all duration-300 disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#D4AF37] hover:scale-110 z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={scrollNext}
        disabled={!canScrollNext}
        className="absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border-2 border-[#D4AF37]/30 shadow-xl flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white hover:border-[#D4AF37] transition-all duration-300 disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#D4AF37] hover:scale-110 z-10"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {news.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`transition-all duration-300 rounded-full ${
              i === selectedIndex
                ? 'w-8 h-2 bg-[#D4AF37]'
                : 'w-2 h-2 bg-slate-300 hover:bg-[#D4AF37]/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function NewsSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedNews, setSelectedNews] = useState(null)

  useEffect(() => {
    async function fetchNews() {
      const { data } = await supabase
        .from('news')
        .select('*, news_images(image_url, caption_fr, caption_en, order)')
        .order('published_at', { ascending: false })
        .limit(10)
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

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedNews) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [selectedNews])

  const useCarousel = news.length > 3

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-b from-[#FAFBFD] via-white to-[#F8FAFC]">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full px-5 py-2 mb-5">
            <Newspaper className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">
              {language === 'fr' ? 'Actualités' : 'Latest News'}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 font-display">
            {t('news.title')}
          </h2>
          <p className="text-lg text-slate-500 mt-4 max-w-2xl mx-auto font-light">
            {t('news.subtitle')}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#D4AF37] to-[#E8CE6A] rounded-full mx-auto mt-6" />
        </motion.div>

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-96 bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl animate-pulse border border-slate-100" />
            ))}
          </div>
        )}

        {/* News display: Grid for <= 3, Carousel for > 3 */}
        {!loading && news.length > 0 && !useCarousel && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((article, i) => (
              <NewsCard
                key={article.id}
                article={article}
                lang={language}
                index={i}
                onClick={() => setSelectedNews(article)}
              />
            ))}
          </div>
        )}

        {!loading && news.length > 0 && useCarousel && (
          <NewsCarousel
            news={news}
            lang={language}
            onCardClick={(article) => setSelectedNews(article)}
          />
        )}

        {/* Empty state */}
        {!loading && news.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-5">
              <Newspaper className="w-10 h-10 opacity-30" />
            </div>
            <p className="text-lg font-medium">{t('news.noNews')}</p>
          </div>
        )}
      </div>

      {/* News detail modal */}
      {selectedNews && (
        <NewsModal
          article={selectedNews}
          lang={language}
          onClose={() => setSelectedNews(null)}
        />
      )}
    </section>
  )
}
