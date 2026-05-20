import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { supabase } from '../../lib/supabaseClient'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react'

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
    <footer className="bg-[#0F172A] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-[#D4AF37] flex items-center justify-center font-bold text-slate-900 text-lg">
                A
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-none">AEI Awards</div>
                <div className="text-[#D4AF37] text-xs tracking-widest uppercase">Excellence & Innovation</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              {t('footer.description')}
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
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
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-slate-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-200 hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-3">
              {[
                { label: t('nav.home'), href: '/' },
                { label: t('nav.apply'), href: '/#apply' },
                { label: t('nav.contact'), href: '/#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-slate-400 hover:text-[#D4AF37] transition-colors duration-200 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-slate-600 group-hover:bg-[#D4AF37] transition-colors duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3">
              {settings.contact_email && (
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {settings.contact_email}
                  </a>
                </li>
              )}
              {settings.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <a
                    href={`tel:${settings.phone}`}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {settings.phone}
                  </a>
                </li>
              )}
              {(settings.address_fr || settings.address_en) && (
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <span className="text-slate-400 text-sm">
                    {settings.address_fr || settings.address_en}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            &copy; {currentYear} AEI Awards. {t('footer.copyright')}
          </p>
          <p className="text-slate-500 text-xs">
            {t('footer.madeWith')}
          </p>
        </div>
      </div>
    </footer>
  )
}
