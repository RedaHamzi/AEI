import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { supabase } from '../../lib/supabaseClient'
import { useAppStore } from '../../stores/appStore'
import { getLocalizedField, formatDate, truncate } from '../../lib/utils'
import { fadeUp, stagger, goldLine, cardHover, cardHoverTransition } from '../../lib/animations'

function NewsCoverFallback() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <rect width="800" height="500" fill="#131108"/>
      <g fill="none" stroke="rgba(201,168,106,.35)">
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i} x1={i * 48} y1="0" x2={i * 48 - 100} y2="500"/>
        ))}
      </g>
      <g transform="translate(560 240)" fill="#c9a86a">
        <path d="M0,-90 L17,-25 L78,-45 L40,9 L88,20 L40,31 L78,90 L17,36 L0,106 L-17,36 L-78,90 L-40,31 L-88,20 L-40,9 L-78,-45 L-17,-25 Z" opacity=".85"/>
      </g>
    </svg>
  )
}

function NewsModal({ article, lang, onClose }) {
  const images = article.news_images || []

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(4px)' }}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 24 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
          style={{ background: '#1a1608', border: '1px solid rgba(212,175,55,0.25)' }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 flex items-center justify-center w-9 h-9 rounded-full"
            style={{ background: 'rgba(0,0,0,0.5)', color: '#D4AF37', fontSize: 20, lineHeight: 1 }}
          >
            ×
          </button>

          {/* Cover image */}
          <div className="w-full overflow-hidden rounded-t-2xl" style={{ height: 260 }}>
            {images[0]?.image_url ? (
              <img
                src={images[0].image_url}
                alt={getLocalizedField(article, 'title', lang)}
                className="w-full h-full object-cover"
              />
            ) : (
              <NewsCoverFallback />
            )}
          </div>

          {/* Content */}
          <div className="p-8">
            <time
              dateTime={article.published_at}
              style={{ color: '#D4AF37', fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase' }}
            >
              {formatDate(article.published_at, lang === 'fr' ? 'fr-FR' : 'en-US')}
            </time>
            <h2
              className="mt-3 mb-5"
              style={{ color: '#f1ebdc', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700, lineHeight: 1.25 }}
            >
              {getLocalizedField(article, 'title', lang)}
            </h2>
            <div
              style={{ color: '#b8ae98', fontSize: 15, lineHeight: 1.75, whiteSpace: 'pre-wrap' }}
            >
              {getLocalizedField(article, 'content', lang)}
            </div>

            {/* Extra images */}
            {images.length > 1 && (
              <div className="mt-8 grid grid-cols-2 gap-3">
                {images.slice(1).map((img, i) => (
                  <img
                    key={i}
                    src={img.image_url}
                    alt=""
                    className="w-full rounded-lg object-cover"
                    style={{ height: 140 }}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function NewsCard({ article, lang, onClick }) {
  const firstImage = article.news_images?.[0]

  return (
    <motion.article
      variants={fadeUp}
      whileHover={cardHover}
      whileTap={{ scale: 0.98 }}
      transition={cardHoverTransition}
      onClick={onClick}
      className="news-card-dark pressable overflow-hidden cursor-pointer"
    >
      <div className="nc-img overflow-hidden">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {firstImage?.image_url ? (
            <img
              src={firstImage.image_url}
              alt={getLocalizedField(article, 'title', lang)}
              className="w-full h-full object-cover"
            />
          ) : (
            <NewsCoverFallback />
          )}
        </motion.div>
      </div>
      <div className="nc-body">
        <time dateTime={article.published_at}>
          {formatDate(article.published_at, lang === 'fr' ? 'fr-FR' : 'en-US')}
        </time>
        <h3>{getLocalizedField(article, 'title', lang)}</h3>
        <p>{truncate(getLocalizedField(article, 'content', lang), 120)}</p>
        <span className="nc-read">{lang === 'fr' ? 'Lire la suite →' : 'Read more →'}</span>
      </div>
    </motion.article>
  )
}

export default function NewsSection() {
  const { t } = useTranslation()
  const { language } = useAppStore()
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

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
    <section className="aei-section" style={{ background: '#131108' }}>
      <div className="aei-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16"
        >
          <span className="eyebrow mb-4 block">
            {language === 'fr' ? 'Actualités' : 'Latest News'}
          </span>
          <h2
            className="display mt-3"
            style={{ fontSize: 'clamp(34px,4.4vw,60px)', color: '#f1ebdc' }}
          >
            {t('news.title')}
          </h2>
          <motion.span
            variants={goldLine}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="block h-px mt-4 origin-left"
            style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)', maxWidth: '200px' }}
          />
          <p className="lead mt-4">{t('news.subtitle')}</p>
        </motion.div>

        {loading && (
          <div className="news-grid-dark">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="news-card-dark opacity-40" style={{ minHeight: 320 }} />
            ))}
          </div>
        )}

        {!loading && news.length > 0 && (
          <motion.div
            className="news-grid-dark"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {news.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                lang={language}
                onClick={() => setSelected(article)}
              />
            ))}
          </motion.div>
        )}

        {!loading && news.length === 0 && (
          <div className="text-center py-16 text-[#8a8474]">
            <p>{t('news.noNews')}</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <NewsModal
            article={selected}
            lang={language}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
