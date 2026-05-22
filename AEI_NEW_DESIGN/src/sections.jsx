// =========================================================
//   AEI Awards — page sections (ES module)
// =========================================================
import { useState, useEffect, useRef } from 'react'
import { useAppStore } from './store'
import { useT, useLang, Reveal, Button, ArrowGlyph, StarMark, Dialog } from './ui'
import { Medallion, HeroLines, VisionIllustration, NewsCover, BigStar } from './illustrations'

// ---------- HERO ----------
export function Hero({ settings }) {
  const t = useT()
  const lang = useLang()
  if (!settings) return null
  const title    = settings[`hero_title_${lang}`]    || []
  const subtitle = settings[`hero_subtitle_${lang}`]
  const edition  = settings[`hero_edition_${lang}`]
  const ceremony = settings[`ceremony_date_${lang}`]
  const deadline = settings[`deadline_${lang}`]

  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-bg"></div>
        <HeroLines/>
      </div>
      <div className="container hero-inner">
        <div>
          <Reveal as="span" className="edition-tag" delay={50}>
            <span className="dot"></span>
            <span>{edition}</span>
          </Reveal>
          <Reveal as="h1" className="display" delay={150} style={{ margin: '28px 0 24px', fontSize: 'clamp(46px, 8vw, 112px)', letterSpacing: '-.02em', lineHeight: '.98' }}>
            <span>{title[0]}</span><br/>
            <span className="it">{title[1]}</span> <span>{title[2]}</span><br/>
            <span>{title[3]}</span><span className="sep"></span>
          </Reveal>
          <Reveal as="p" className="lead" delay={250} style={{ fontSize: 'clamp(17px, 1.4vw, 20px)', maxWidth: '56ch', margin: '0 0 40px' }}>
            {subtitle}
          </Reveal>
          <Reveal className="hero-ctas" delay={350}>
            <Button as="a" href="#apply" variant="primary">
              {t('hero.cta1')} <ArrowGlyph className="arrow"/>
            </Button>
            <Button as="a" href="#categories" variant="ghost">{t('hero.cta2')}</Button>
          </Reveal>
          <Reveal as="dl" className="hero-meta" delay={450}>
            <div><dt>{t('hero.meta.ceremony')}</dt><dd>{ceremony}</dd></div>
            <div><dt>{t('hero.meta.location')}</dt><dd>{t('hero.meta.location.v')}</dd></div>
            <div><dt>{t('hero.meta.deadline')}</dt><dd>{deadline}</dd></div>
          </Reveal>
        </div>
        <Reveal delay={250}>
          <Medallion/>
        </Reveal>
      </div>
    </section>
  )
}

// ---------- STATS ----------
function useCounter(target, run) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(target); return }
    const dur = 1400, start = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setV(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, target])
  return v.toLocaleString()
}

function Stat({ target, sup, label }) {
  const [run, setRun] = useState(false)
  useEffect(() => {
    const r1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => setRun(true))
    })
    return () => cancelAnimationFrame(r1)
  }, [])
  const v = useCounter(target, run)
  return (
    <div className="stat">
      <div className="num">{v}{sup ? <sup>{sup}</sup> : null}</div>
      <div className="lbl">{label}</div>
    </div>
  )
}

export function StatsBand() {
  const t = useT()
  return (
    <section className="stats" aria-label="Key figures">
      <div className="container">
        <div className="stats-grid">
          <Stat target={6}    label={t('stats.s1')}/>
          <Stat target={24}   label={t('stats.s2')}/>
          <Stat target={2400} sup={t('stats.s3.sup')} label={t('stats.s3')}/>
          <Stat target={1}    sup={t('stats.s4.sup')} label={t('stats.s4')}/>
        </div>
      </div>
    </section>
  )
}

// ---------- CATEGORIES ----------
export function Categories({ categories }) {
  const t = useT()
  const lang = useLang()
  if (!categories) return null

  return (
    <section className="section" id="categories">
      <div className="container">
        <Reveal as="div" className="sec-head">
          <div>
            <span className="eyebrow">{t('cat.eyebrow')}</span>
            <h2 className="display">{t('cat.h2')}</h2>
          </div>
          <p className="lead">{t('cat.lead')}</p>
        </Reveal>
        <div className="cats">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <button
                type="button"
                className="cat-card"
                onClick={() => useAppStore.getState().openDialog('category', c)}
                aria-label={`${t('cat.open')} — ${c[`name_${lang}`]}`}
              >
                <svg className="star" viewBox="0 0 100 100" aria-hidden="true">
                  <path fill="currentColor" d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z"/>
                </svg>
                <div className="num">N° {String(i+1).padStart(2,'0')}</div>
                <h3>{c[`name_${lang}`]}</h3>
                <p>{(c[`description_${lang}`] || '').split(/(?<=\.)\s/)[0]}</p>
                <div className="footer-row">
                  <span>{c[`tag_${lang}`]}</span>
                  <span className="go">{t('cat.open')} →</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- VISION ----------
export function Vision({ vision }) {
  const t = useT()
  const lang = useLang()
  if (!vision) return null

  return (
    <section className="section" id="vision" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal as="div" className="sec-head">
          <div>
            <span className="eyebrow">{t('vision.eyebrow')}</span>
            <h2 className="display">{vision[`title_${lang}`]}</h2>
          </div>
          <p className="lead">{vision[`content_${lang}`]}</p>
        </Reveal>
        <div className="vision-grid">
          <Reveal>
            <blockquote className="pull">
              <p>{vision[`quote_${lang}`]}</p>
              <cite>{vision[`quote_cite_${lang}`]}</cite>
            </blockquote>
            <div className="pillars">
              {vision.pillars.map((p, i) => (
                <Reveal as="div" key={p.id} className="pillar" delay={i*100}>
                  <div className="idx">{p.id}.</div>
                  <div>
                    <h3>{p[`h_${lang}`]}</h3>
                    <p>{p[`b_${lang}`]}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
          <Reveal delay={200}>
            <VisionIllustration/>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ---------- PARTNERS ----------
export function Partners({ partners }) {
  const t = useT()
  if (!partners) return null

  const officials = partners.filter((p) => p.type === 'partner' && p.tier === 'official')
  const media     = partners.filter((p) => p.type === 'partner' && p.tier === 'media')
  const sponsors  = partners.filter((p) => p.type === 'sponsor')

  const LogoCell = ({ p, big }) => (
    <a key={p.name} href={p.website_url} className={`logo-cell${big ? ' big' : ''}`}>
      {p.logo_url
        ? <img src={p.logo_url} alt={p.name} className="partner-logo"/>
        : p.name
      }
    </a>
  )

  return (
    <section className="section" id="partners" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal as="div" className="sec-head">
          <div>
            <span className="eyebrow">{t('partners.eyebrow')}</span>
            <h2 className="display">{t('partners.h2')}</h2>
          </div>
          <p className="lead">{t('partners.lead')}</p>
        </Reveal>

        <Reveal as="div" className="tiers">
          {officials.length > 0 && (
            <div className="tier">
              <div className="tier-head"><span className="label">{t('partners.official')}</span><span className="line"></span></div>
              <div className={`logo-grid cols-${Math.min(officials.length, 3)}`}>
                {officials.map((p) => <LogoCell key={p.name} p={p} big/>)}
              </div>
            </div>
          )}
          {media.length > 0 && (
            <div className="tier">
              <div className="tier-head"><span className="label">{t('partners.media')}</span><span className="line"></span></div>
              <div className={`logo-grid cols-${Math.min(media.length, 5)}`}>
                {media.map((p) => <LogoCell key={p.name} p={p}/>)}
              </div>
            </div>
          )}
          {sponsors.length > 0 && (
            <div className="tier">
              <div className="tier-head"><span className="label">{t('partners.sponsors')}</span><span className="line"></span></div>
              <div className={`logo-grid cols-${Math.min(sponsors.length, 6)}`}>
                {sponsors.map((p) => <LogoCell key={p.name} p={p}/>)}
              </div>
            </div>
          )}
        </Reveal>

        <Reveal delay={120}>
          <div style={{
            marginTop: 64, padding: 48,
            border: '1px solid var(--line-2)', borderRadius: 'var(--radius)',
            background: 'radial-gradient(circle at 100% 0%, rgba(201,168,106,.08), transparent 50%), var(--bg-2)',
            display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between'
          }}>
            <h3 style={{ margin:0, fontFamily:'var(--serif)', fontWeight:500, fontSize:'clamp(24px,2.6vw,32px)', maxWidth:'28ch' }}>{t('partners.cta.h')}</h3>
            <Button as="a" href="#contact" variant="primary">{t('partners.cta.b')} <ArrowGlyph className="arrow"/></Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ---------- NEWS ----------
export function News({ items }) {
  const t = useT()
  const lang = useLang()
  if (!items) return null

  return (
    <section className="section" id="news" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal as="div" className="sec-head">
          <div>
            <span className="eyebrow">{t('news.eyebrow')}</span>
            <h2 className="display">{t('news.h2')}</h2>
          </div>
          <p className="lead">{t('news.lead')}</p>
        </Reveal>

        <div className="news-grid">
          {items.slice(0, 3).map((n, i) => (
            <Reveal key={n.slug} delay={i*80}>
              <button
                type="button"
                className="news-card"
                onClick={() => useAppStore.getState().openDialog('news', n)}
                aria-label={`${t('news.read')} — ${n[`title_${lang}`]}`}
              >
                <div className="img">
                  {n.images?.[0]?.url
                    ? <img src={n.images[0].url} alt={n.images[0][`caption_${lang}`] || n[`title_${lang}`]} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                    : <NewsCover id={n.images?.[0]?.id || n.slug}/>
                  }
                </div>
                <div className="body">
                  <time>{new Intl.DateTimeFormat(lang, { day:'2-digit', month:'long', year:'numeric' }).format(new Date(n.published_at))}</time>
                  <h3>{n[`title_${lang}`]}</h3>
                  <p>{n[`excerpt_${lang}`]}</p>
                  <span className="read">{t('news.read')} →</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- JURY ----------
export function Jury({ members }) {
  const t = useT()
  const lang = useLang()
  if (!members) return null

  const initials = (name) =>
    name.split(/[\s\-']+/).filter(Boolean).slice(0,2).map((p) => p[0]).join('').toUpperCase()

  return (
    <section className="section" id="jury" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal as="div" className="sec-head">
          <div>
            <span className="eyebrow">{t('jury.eyebrow')}</span>
            <h2 className="display">{t('jury.h2')}</h2>
          </div>
          <p className="lead">{t('jury.lead')}</p>
        </Reveal>

        <Reveal as="div" className="jury-grid">
          {members.map((m) => (
            <article key={m.name} className="juror">
              <div className="avatar">
                {m.photo_url
                  ? <img src={m.photo_url} alt={m.name} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                  : initials(m.name)
                }
              </div>
              <h3>{m.name}</h3>
              <p>{m[`title_${lang}`]}</p>
              <div className="country" style={{ marginTop:18, fontSize:10, letterSpacing:'.26em', textTransform:'uppercase', color:'var(--gold)' }}>{m.country}</div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

// ---------- APPLY BAND (CTA) ----------
export function ApplyBand() {
  const t = useT()
  return (
    <section className="apply-band">
      <BigStar className="big-star"/>
      <div className="container">
        <Reveal>
          <span className="eyebrow" style={{ justifyContent:'center' }}>{t('band.eyebrow')}</span>
          <h2 className="display">{t('band.h2')}</h2>
          <p className="lead">{t('band.lead')}</p>
          <div className="ctas">
            <Button as="a" href="#apply" variant="primary">{t('band.cta1')} <ArrowGlyph className="arrow"/></Button>
            <Button as="a" href="#contact" variant="ghost">{t('band.cta2')}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ---------- DIALOG ROUTER ----------
export function DialogRouter() {
  const dialog = useAppStore((s) => s.dialog)
  const lang = useLang()
  const t = useT()
  const open = !!dialog
  const kind = dialog && dialog.kind
  const p = dialog && dialog.payload

  return (
    <Dialog open={open} onClose={() => useAppStore.getState().closeDialog()} className={kind === 'news' ? 'news-dialog' : ''}>
      {open && kind === 'category' && p && (
        <div>
          <svg className="star" viewBox="0 0 100 100"><path fill="currentColor" d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z"/></svg>
          <div className="num">{p[`tag_${lang}`]}</div>
          <h3>{p[`name_${lang}`]}</h3>
          {String(p[`description_${lang}`] || '').split('\n').map((para, i) => <p key={i}>{para}</p>)}
          <Button as="a" href="#apply" variant="primary" onClick={() => useAppStore.getState().closeDialog()}>
            {t('nav.cta')} <ArrowGlyph className="arrow"/>
          </Button>
        </div>
      )}
      {open && kind === 'news' && p && (
        <div>
          <div className="news-hero">
            {p.images?.[0]?.url
              ? <img src={p.images[0].url} alt={p.images[0][`caption_${lang}`] || p[`title_${lang}`]} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
              : <NewsCover id={p.images?.[0]?.id || p.slug}/>
            }
          </div>
          <div className="news-body">
            <div className="num" style={{ marginBottom:10 }}>
              {t('dialog.published')} {new Intl.DateTimeFormat(lang, { day:'2-digit', month:'long', year:'numeric' }).format(new Date(p.published_at))}
            </div>
            <h3>{p[`title_${lang}`]}</h3>
            {String(p[`content_${lang}`] || '').split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </div>
      )}
    </Dialog>
  )
}
