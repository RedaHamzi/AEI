import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { supabase } from '../../lib/supabaseClient'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, ArrowRight } from 'lucide-react'

export default function Footer() {
  const { t } = useTranslation()
  const [settings, setSettings] = useState({})

  useEffect(() => {
    async function fetchSettings() {
      const { data } = await supabase.from('site_settings').select('key, value')
      if (data) {
        const s = {}
        data.forEach((row) => (s[row.key] = row.value))
        setSettings(s)
      }
    }
    fetchSettings()
  }, [])

  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-gradient-to-b from-[#0a0f1a] to-[#060a12] border-t border-[#D4AF37]/10 overflow-hidden">
      {/* Decorative top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/3 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#D4AF37]/2 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#B8960C] flex items-center justify-center font-bold text-slate-900 text-xl shadow-lg shadow-[#D4AF37]/20">
                A
              </div>
              <div>
                <div className="text-white font-bold text-xl leading-none tracking-wide">AEI Awards</div>
                <div className="text-[#D4AF37]/80 text-xs tracking-[0.25em] uppercase mt-1">Excellence & Innovation</div>
              </div>
            </div>
            <p className="text-slate-400/80 text-sm leading-relaxed max-w-sm font-light">
              {t('footer.description')}
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-8">
              {[
                { Icon: Linkedin, href: '#', label: 'LinkedIn' },
                { Icon: Twitter, href: '#', label: 'Twitter' },
                { Icon: Facebook, href: '#', label: 'Facebook' },
                { Icon: Instagram, href: '#', label: 'Instagram' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#D4AF37]/10"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-[0.2em]">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-4">
              {[
                { label: t('nav.home'), href: '/' },
                { label: t('nav.apply'), href: '/#apply' },
                { label: t('nav.contact'), href: '/#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-slate-400/80 hover:text-[#D4AF37] transition-all duration-300 text-sm flex items-center gap-3 group font-light"
                  >
                    <ArrowRight className="w-3 h-3 text-[#D4AF37]/40 group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-[0.2em]">
              Contact
            </h3>
            <ul className="space-y-4">
              {settings.contact_email && (
                <li className="flex items-start gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/5 border border-[#D4AF37]/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37]/30 transition-colors duration-300">
                    <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </div>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="text-slate-400/80 hover:text-white transition-colors duration-300 text-sm font-light mt-1.5"
                  >
                    {settings.contact_email}
                  </a>
                </li>
              )}
              {settings.phone && (
                <li className="flex items-start gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/5 border border-[#D4AF37]/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37]/30 transition-colors duration-300">
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </div>
                  <a
                    href={`tel:${settings.phone}`}
                    className="text-slate-400/80 hover:text-white transition-colors duration-300 text-sm font-light mt-1.5"
                  >
                    {settings.phone}
                  </a>
                </li>
              )}
              {(settings.address_fr || settings.address_en) && (
                <li className="flex items-start gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/5 border border-[#D4AF37]/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#D4AF37]/30 transition-colors duration-300">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </div>
                  <span className="text-slate-400/80 text-sm font-light mt-1.5">
                    {settings.address_fr || settings.address_en}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs font-light tracking-wide">
            &copy; {currentYear} AEI Awards. {t('footer.copyright')}
          </p>
          <p className="text-slate-600 text-xs font-light tracking-wide">
            {t('footer.madeWith')}
          </p>
        </div>
      </div>
    </footer>
  )
}
