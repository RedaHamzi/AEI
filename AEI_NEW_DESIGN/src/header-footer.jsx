// =========================================================
//   AEI Awards — Header & Footer (ES module)
// =========================================================
import { useState, useEffect } from 'react'
import { useAppStore } from './store'
import { useT, useLang, Button, StarMark, ArrowGlyph } from './ui'

function ScrollProgress() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setW(h > 0 ? (window.scrollY / h) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="scroll-progress" style={{ width: w + '%' }} aria-hidden="true"/>
}

function Brand({ small = false }) {
  return (
    <a href="#top" className="brand" aria-label="AEI Awards — Home">
      <StarMark className="mark" size={22}/>
      <span><b>AEI</b> Awards{!small && <i>EST. 2026</i>}</span>
    </a>
  )
}

function LangSwitch() {
  const lang = useLang()
  return (
    <div className="lang" role="group" aria-label="Language">
      <button type="button" aria-pressed={lang === 'fr'} onClick={() => useAppStore.getState().setLang('fr')}>FR</button>
      <button type="button" aria-pressed={lang === 'en'} onClick={() => useAppStore.getState().setLang('en')}>EN</button>
    </div>
  )
}

export function Header() {
  const t = useT()
  const menuOpen = useAppStore((s) => s.menuOpen)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
  }, [menuOpen])

  return (
    <>
      <ScrollProgress/>
      <header className={`site ${scrolled ? 'scrolled' : ''}`} id="siteHeader">
        <div className="container nav" role="navigation" aria-label="Primary">
          <Brand/>
          <ul className="nav-links">
            <li><a href="#top">{t('nav.home')}</a></li>
            <li><a href="#apply">{t('nav.apply')}</a></li>
            <li><a href="#contact">{t('nav.contact')}</a></li>
          </ul>
          <div className="nav-actions">
            <LangSwitch/>
            <Button as="a" href="#apply" size="sm" variant="primary">
              {t('nav.cta')} <ArrowGlyph className="arrow"/>
            </Button>
            <button
              className="menu-btn"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              onClick={() => menuOpen ? useAppStore.getState().closeMenu() : useAppStore.getState().openMenu()}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
        <nav className="mobile-menu" id="mobileMenu" aria-label="Mobile">
          <ul>
            <li><a href="#top"     onClick={() => useAppStore.getState().closeMenu()}>{t('nav.home')}</a></li>
            <li><a href="#apply"   onClick={() => useAppStore.getState().closeMenu()}>{t('nav.apply')}</a></li>
            <li><a href="#contact" onClick={() => useAppStore.getState().closeMenu()}>{t('nav.contact')}</a></li>
          </ul>
        </nav>
      </header>
    </>
  )
}

function SocialIcon({ name }) {
  const common = { width:14, height:14, viewBox:'0 0 24 24', fill:'none', stroke:'currentColor', strokeWidth:1.6 }
  if (name === 'instagram') return (<svg {...common}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg>)
  if (name === 'linkedin')  return (<svg {...common}><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v8M8 7v.01M12 18v-5a2 2 0 014 0v5M12 12v6"/></svg>)
  if (name === 'x')         return (<svg {...common}><path d="M4 4l16 16M20 4L4 20"/></svg>)
  if (name === 'youtube')   return (<svg {...common}><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>)
  return null
}

export function Footer({ settings }) {
  const t = useT()
  const lang = useLang()
  const address = settings ? settings[`address_${lang}`] : ''
  return (
    <footer className="site">
      <div className="container">
        <div className="foot-grid">
          <div className="foot foot-brand">
            <Brand small/>
            <p>{t('foot.about')}</p>
          </div>
          <div className="foot">
            <h4>{t('foot.h1')}</h4>
            <ul>
              <li><a href="#vision">{t('foot.l.vision')}</a></li>
              <li><a href="#categories">{t('foot.l.cats')}</a></li>
              <li><a href="#jury">{t('foot.l.jury')}</a></li>
              <li><a href="#partners">{t('foot.l.partners')}</a></li>
              <li><a href="#apply">{t('nav.apply')}</a></li>
            </ul>
          </div>
          <div className="foot">
            <h4>{t('foot.h2')}</h4>
            <ul>
              <li><a href={`mailto:${settings ? settings.contact_email : ''}`}>{settings ? settings.contact_email : ''}</a></li>
              <li><a href="#">{settings ? settings.phone : ''}</a></li>
              <li style={{ color:'var(--ivory-mut)', whiteSpace:'pre-line', fontSize:13 }}>{address}</li>
            </ul>
          </div>
          <div className="foot">
            <h4>{t('foot.h3')}</h4>
            <div className="socials" aria-label="Social links">
              <a href="#" aria-label="Instagram"><SocialIcon name="instagram"/></a>
              <a href="#" aria-label="LinkedIn"><SocialIcon name="linkedin"/></a>
              <a href="#" aria-label="X"><SocialIcon name="x"/></a>
              <a href="#" aria-label="YouTube"><SocialIcon name="youtube"/></a>
            </div>
            <ul style={{ marginTop:28 }}>
              <li><a href="#">{t('foot.l.reg')}</a></li>
              <li><a href="#">{t('foot.l.faq')}</a></li>
              <li><a href="#">{t('foot.l.press')}</a></li>
              <li><a href="#">{t('foot.l.mentions')}</a></li>
              <li><a href="#">{t('foot.l.privacy')}</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <div>{t('foot.copy')}</div>
          <div className="credit">{t('foot.designed')}<a href="#">Avalon Labs</a></div>
        </div>
      </div>
    </footer>
  )
}
