import { useState, useEffect } from 'react'
import { useAppStore } from '../store'
import { useT, useLang, ToastHost } from '../ui'
import { Header, Footer } from '../header-footer'
import {
  Hero, StatsBand, Categories, Vision, Partners,
  News, Jury, ApplyBand, DialogRouter
} from '../sections'
import { ApplySection, ContactSection } from '../forms'
import { getCategories, getJury, getPartners, getNews, getVision, getSiteSettings } from '../services'

export function HomePage() {
  const t = useT()
  const lang = useLang()
  const [data, setData] = useState({
    categories: null, jury: null, partners: null,
    news: null, vision: null, settings: null
  })

  useEffect(() => {
    let cancel = false
    Promise.all([
      getCategories(), getJury(), getPartners(),
      getNews(), getVision(), getSiteSettings()
    ]).then(([categories, jury, partners, news, vision, settings]) => {
      if (cancel) return
      setData({ categories, jury, partners, news, vision, settings })
    })
    return () => { cancel = true }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('meta.title')
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', t('meta.desc'))
  }, [lang, t])

  return (
    <>
      <a className="skip-link" href="#main">{t('a11y.skip')}</a>
      <Header/>
      <main id="main">
        <Hero settings={data.settings}/>
        <StatsBand/>
        <Categories categories={data.categories}/>
        <Vision vision={data.vision}/>
        <Partners partners={data.partners}/>
        <News items={data.news}/>
        <Jury members={data.jury}/>
        <ApplyBand/>
        <ApplySection categories={data.categories}/>
        <ContactSection settings={data.settings}/>
      </main>
      <Footer settings={data.settings}/>
      <DialogRouter/>
    </>
  )
}
