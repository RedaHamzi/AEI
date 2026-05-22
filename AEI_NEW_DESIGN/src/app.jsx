/* =========================================================
   AEI Awards — App shell + ReactDOM render
   ========================================================= */
const { useEffect: appUE, useState: appUS } = React;
const S = window.AEI_SERVICES;

function App(){
  const t = useT();
  const lang = useLang();
  const [data, setData] = appUS({
    categories: null, jury: null, partners: null,
    news: null, vision: null, settings: null
  });

  // Load mock data once
  appUE(() => {
    let cancel = false;
    Promise.all([
      S.getCategories(), S.getJury(), S.getPartners(),
      S.getNews(), S.getVision(), S.getSiteSettings()
    ]).then(([categories, jury, partners, news, vision, settings]) => {
      if (cancel) return;
      setData({ categories, jury, partners, news, vision, settings });
    });
    return () => { cancel = true; };
  }, []);

  // Sync <html lang> + meta tags with language
  appUE(() => {
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.desc"));
  }, [lang]);

  return (
    <>
      <a className="skip-link" href="#main">{t("a11y.skip")}</a>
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
      <ToastHost/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
