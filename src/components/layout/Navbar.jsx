import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Menu, X, Globe, ChevronDown } from 'lucide-react'
import { useAppStore } from '../../stores/appStore'

export default function Navbar() {
  const { t } = useTranslation()
  const { language, setLanguage } = useAppStore()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  const isHomepage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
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
      const el = document.getElementById(section)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileOpen(false)
  }

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/'
    return location.hash === href.split('#')[1] ? `#${location.hash}` : false
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomepage
          ? 'bg-[#0F172A]/95 backdrop-blur-md shadow-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#D4AF37] flex items-center justify-center font-bold text-slate-900 text-lg group-hover:scale-110 transition-transform duration-200">
              A
            </div>
            <div>
              <div className="text-white font-bold text-lg leading-none tracking-wide">AEI Awards</div>
              <div className="text-[#D4AF37] text-xs tracking-widest uppercase">Excellence & Innovation</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(e) => handleNavClick(e, link.section)}
                className="relative text-slate-300 hover:text-white transition-colors duration-200 font-medium text-sm group"
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-1 left-0 h-0.5 bg-[#D4AF37] rounded-full"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.2 }}
                />
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors duration-200 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-white/10"
              >
                <Globe className="w-4 h-4" />
                <span className="uppercase">{language}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
                  >
                    {['fr', 'en'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => { setLanguage(lang); setLangOpen(false) }}
                        className={`block w-full px-5 py-2.5 text-sm text-left hover:bg-white/10 transition-colors ${
                          language === lang ? 'text-[#D4AF37] font-semibold' : 'text-slate-300'
                        }`}
                      >
                        {lang === 'fr' ? 'Français' : 'English'}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA */}
            <Link
              to="/#apply"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault()
                  document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="bg-[#D4AF37] text-slate-900 hover:bg-[#B8960C] font-semibold rounded-full px-5 py-2 text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
            >
              {t('nav.apply')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0F172A]/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={(e) => handleNavClick(e, link.section)}
                  className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 font-medium"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-2 pt-2 border-t border-white/10 mt-2">
                {['fr', 'en'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                      language === lang
                        ? 'bg-[#D4AF37] text-slate-900'
                        : 'text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {lang === 'fr' ? 'FR' : 'EN'}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
