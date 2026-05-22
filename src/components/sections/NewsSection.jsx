import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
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

function NewsCard({ article, lang }) {
  const firstImage = article.news_images?.[0]

  return (
    <motion.article
      variants={fadeUp}
      whileHover={cardHover}
      whileTap={{ scale: 0.98 }}
      transition={cardHoverTransition}
      className="news-card-dark pressable overflow-hidden"
    >
      {/* Image with zoom on hover */}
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
        {/* Section header */}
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
          {/* Gold animated underline */}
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
              <div
                key={i}
                className="news-card-dark opacity-40"
                style={{ minHeight: 320 }}
              />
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
              <NewsCard key={article.id} article={article} lang={language} />
            ))}
          </motion.div>
        )}

        {!loading && news.length === 0 && (
          <div className="text-center py-16 text-[#8a8474]">
            <p>{t('news.noNews')}</p>
          </div>
        )}
      </div>
    </section>
  )
}
