import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../../stores/appStore'

function StarMark({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z"
      />
    </svg>
  )
}

export default function Navbar() {
  const { t } = useTranslation()
  const { language, setLanguage } = useAppStore()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY
      setIsScrolled(sy > 20)
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(maxScroll > 0 ? (sy / maxScroll) * 100 : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
  }, [location.pathname])

  const navLinks = [
    { label: t('nav.home'), href: '/', section: null },
    { label: t('nav.apply'), href: '/#apply', section: 'apply' },
    { label: t('nav.contact'), href: '/#contact', section: 'contact' },
  ]

  const handleNavClick = (e, section) => {
    if (section && location.pathname === '/') {
      e.preventDefault()
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileOpen(false)
  }

  const handleApplyClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault()
      document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileOpen(false)
  }

  return (
    <>
      {/* Scroll progress */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'backdrop-blur-[14px] saturate-[120%] bg-[rgba(13,12,9,.85)] border-b border-[rgba(214,188,134,.14)]'
            : 'backdrop-blur-[14px] saturate-[120%] bg-[rgba(13,12,9,.55)] border-b border-transparent'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,56px)]">
          <div className="flex items-center justify-between h-[76px]">

            {/* Brand */}
            <Link to="/" className="inline-flex items-center gap-3">
              <StarMark className="w-[22px] h-[22px] text-[#c9a86a] flex-shrink-0" />
              <span
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="font-semibold text-[18px] tracking-[.14em] text-[#f1ebdc] uppercase whitespace-nowrap"
              >
                AEI Awards
              </span>
              <i
                className="not-italic text-[#8a8474] text-[10px] tracking-[.3em] ml-1 pl-3 border-l border-[rgba(214,188,134,.28)] hidden sm:inline"
                style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
              >
                ALGIERS · MMXXVI
              </i>
            </Link>

            {/* Desktop nav links */}
            <ul className="hidden lg:flex gap-9 list-none m-0 p-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    onClick={(e) => handleNavClick(e, link.section)}
                    className="text-[13px] tracking-[.04em] text-[#c9c3b3]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right side: lang toggle + CTA */}
            <div className="hidden md:flex items-center gap-[14px]">
              {/* Language pill */}
              <div className="inline-flex items-center border border-[rgba(214,188,134,.28)] rounded-full p-[3px] bg-[rgba(0,0,0,.2)]">
                {['fr', 'en'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    aria-pressed={language === lang}
                    className={`text-[11px] tracking-[.14em] font-medium px-3 py-[7px] rounded-full transition-colors duration-[250ms] uppercase ${
                      language === lang
                        ? 'bg-[#c9a86a] text-[#0d0c09]'
                        : 'text-[#8a8474] bg-transparent'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {/* CTA */}
              <Link
                to="/#apply"
                onClick={handleApplyClick}
                className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[.12em] uppercase px-[22px] py-[14px] rounded-full bg-[#c9a86a] text-[#0d0c09] border border-transparent"
              >
                {t('nav.apply')}
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden flex flex-col gap-[5px] w-9 h-9 items-center justify-center bg-transparent border-0 cursor-pointer relative z-50"
              aria-label="Toggle menu"
            >
              <span
                className="w-[22px] h-px bg-[#f1ebdc] transition-transform duration-300 origin-center"
                style={isMobileOpen ? { transform: 'translateY(6px) rotate(45deg)' } : {}}
              />
              <span
                className="w-[22px] h-px bg-[#f1ebdc] transition-opacity duration-300"
                style={isMobileOpen ? { opacity: 0 } : {}}
              />
              <span
                className="w-[22px] h-px bg-[#f1ebdc] transition-transform duration-300 origin-center"
                style={isMobileOpen ? { transform: 'translateY(-6px) rotate(-45deg)' } : {}}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="md:hidden fixed left-0 right-0 top-[76px] bg-[#0d0c09] border-t border-[rgba(214,188,134,.14)] z-40 px-[clamp(20px,4vw,56px)] py-8 overflow-y-auto"
              style={{ height: 'calc(100vh - 76px)' }}
            >
              {/* Stagger nav links */}
              <motion.ul
                className="list-none m-0 p-0 grid gap-1"
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
              >
                {navLinks.map((link) => (
                  <motion.li
                    key={link.href}
                    variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } }}
                  >
                    <motion.div whileTap={{ scale: 0.97, x: 4 }} transition={{ type: 'spring', stiffness: 400 }}>
                      <Link
                        to={link.href}
                        onClick={(e) => handleNavClick(e, link.section)}
                        className="block text-[28px] py-[14px] border-b border-[rgba(214,188,134,.14)] text-[#f1ebdc]"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  </motion.li>
                ))}
              </motion.ul>
              {/* Mobile lang toggle */}
              <div className="inline-flex items-center border border-[rgba(214,188,134,.28)] rounded-full p-[3px] bg-[rgba(0,0,0,.2)] mt-8">
                {['fr', 'en'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    aria-pressed={language === lang}
                    className={`text-[11px] tracking-[.14em] font-medium px-3 py-[7px] rounded-full transition-colors duration-[250ms] uppercase ${
                      language === lang
                        ? 'bg-[#c9a86a] text-[#0d0c09]'
                        : 'text-[#8a8474] bg-transparent'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
