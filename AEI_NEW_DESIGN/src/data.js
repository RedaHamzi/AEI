// =========================================================
//   AEI Awards — mock data + i18n strings (ES module)
// =========================================================

const _up = (id, w, h, extra = '') =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&crop=faces&auto=format&q=80${extra}`

// ---------- Award categories ----------
const award_categories = [
  { slug: 'innovation-tech', order: 1, is_featured: true,
    name_fr: 'Innovation Technologique', name_en: 'Technological Innovation',
    description_fr: "Une avancée technique, un produit ou une plateforme qui repousse les frontières du possible en Algérie et au-delà. Cette distinction récompense l'audace technologique, la qualité d'ingénierie et l'impact mesurable d'une innovation déployée sur le marché.",
    description_en: 'A technical breakthrough, product or platform that pushes the boundaries of what is possible in Algeria and beyond. This distinction rewards technological audacity, engineering quality, and the measurable impact of an innovation deployed at scale.',
    icon: 'chip', tag_fr: 'Tech · R&D', tag_en: 'Tech · R&D' },
  { slug: 'entrepreneurial-excellence', order: 2, is_featured: true,
    name_fr: 'Excellence Entrepreneuriale', name_en: 'Entrepreneurial Excellence',
    description_fr: "Une entreprise dont la stratégie, la croissance et la rigueur d'exécution incarnent un nouveau standard pour le tissu économique national. Le jury évalue la trajectoire, la gouvernance, la performance et la vision long terme.",
    description_en: "A company whose strategy, growth and operational discipline set a new standard for the country's economic fabric. The jury evaluates trajectory, governance, performance, and long-term vision.",
    icon: 'growth', tag_fr: 'Économie · Croissance', tag_en: 'Economy · Growth' },
  { slug: 'social-impact', order: 3, is_featured: true,
    name_fr: 'Impact Social & Durabilité', name_en: 'Social Impact & Sustainability',
    description_fr: 'Une initiative dont la portée sociale, environnementale ou territoriale apporte une réponse durable à un défi du pays. Cette catégorie distingue les organisations qui conjuguent rentabilité, responsabilité et transformation profonde.',
    description_en: 'An initiative whose social, environmental or territorial reach delivers a lasting answer to a national challenge. This category honours organisations that combine profitability, responsibility and deep transformation.',
    icon: 'leaf', tag_fr: 'RSE · ESG · Territoires', tag_en: 'CSR · ESG · Territories' },
  { slug: 'digital-transformation', order: 4, is_featured: false,
    name_fr: 'Transformation Numérique', name_en: 'Digital Transformation',
    description_fr: "Une organisation publique ou privée qui a su repenser son modèle, ses opérations ou ses services par le numérique avec un impact mesurable sur ses clients, ses équipes et son secteur.",
    description_en: 'A public or private organisation that has reinvented its model, operations or services through digital — with measurable impact on its customers, teams and sector.',
    icon: 'grid', tag_fr: 'Digital · Stratégie', tag_en: 'Digital · Strategy' },
  { slug: 'young-talent', order: 5, is_featured: false,
    name_fr: "Jeune Talent de l'Année", name_en: 'Young Talent of the Year',
    description_fr: "Une personnalité de moins de 35 ans dont la trajectoire incarne le potentiel d'une nouvelle Algérie créative, scientifique ou entrepreneuriale. Le jury récompense la singularité du parcours et la promesse future.",
    description_en: 'A personality under 35 whose trajectory embodies the potential of a new creative, scientific or entrepreneurial Algeria. The jury rewards the uniqueness of the journey and future promise.',
    icon: 'spark', tag_fr: 'Talent · Relève', tag_en: 'Talent · Next Gen' },
  { slug: 'international-outreach', order: 6, is_featured: false,
    name_fr: 'Rayonnement International', name_en: 'International Outreach',
    description_fr: "Une marque, une institution ou une figure qui porte le savoir-faire, la création et la culture algériens à l'international avec excellence et exigence.",
    description_en: 'A brand, institution or figure carrying Algerian craft, creation and culture onto the international stage with excellence and exacting standards.',
    icon: 'globe', tag_fr: 'Export · Diplomatie', tag_en: 'Export · Diplomacy' }
]

// ---------- Jury ----------
const jury_members = [
  { name: 'Amel Belkacem', title_fr: 'Directrice Générale · Pôle industriel national', title_en: 'Chief Executive · National industrial group',
    bio_fr: '30 ans d'expérience dans l'industrie algérienne, pionnière de la modernisation du secteur manufacturier.',
    bio_en: '30 years in Algerian industry, a pioneer of manufacturing modernisation.',
    order: 1, country: 'Alger',
    photo_url: _up('1573496359142-b8d87734a5a2', 300, 300, '&crop=faces') },
  { name: 'Yacine Hamadi', title_fr: 'Fondateur · Plateforme deeptech', title_en: 'Founder · Deeptech platform',
    bio_fr: 'Entrepreneur, fondateur d'une plateforme deeptech à rayonnement Maghreb-Afrique.',
    bio_en: 'Entrepreneur, founder of a deeptech platform across the Maghreb and Africa.',
    order: 2, country: 'Oran',
    photo_url: _up('1560250097-0b93528c311a', 300, 300, '&crop=faces') },
  { name: 'Sarah Khelifi', title_fr: "Professeure · École polytechnique d'Alger", title_en: 'Professor · École Polytechnique of Algiers',
    bio_fr: "Chercheuse en intelligence artificielle, médaille d'argent de l'Académie des sciences.",
    bio_en: 'AI researcher, silver medal of the Academy of Sciences.',
    order: 3, country: 'Alger',
    photo_url: _up('1580489944761-15a19d654956', 300, 300, '&crop=faces') },
  { name: 'Riad Mansouri', title_fr: 'Investisseur · Fonds Maghreb Growth', title_en: 'Investor · Maghreb Growth Fund',
    bio_fr: "Capital-investisseur, ancien Managing Director de fonds européens dédiés à l'Afrique.",
    bio_en: 'Private equity investor, former MD of European funds dedicated to Africa.',
    order: 4, country: 'Paris',
    photo_url: _up('1507003211169-0a1dd7228f2d', 300, 300, '&crop=faces') },
  { name: 'Lila Zenati', title_fr: 'Architecte · Atelier patrimoine & cité', title_en: 'Heritage & City studio',
    bio_fr: "Architecte, lauréate du Prix Aga Khan d'architecture pour la rénovation de la Casbah.",
    bio_en: 'Architect, Aga Khan Award laureate for the renovation of the Kasbah.',
    order: 5, country: 'Constantine',
    photo_url: _up('1438761681033-6461ffad8d80', 300, 300, '&crop=faces') },
  { name: 'Mehdi Ouali', title_fr: 'Directeur Innovation · Groupe énergétique', title_en: 'Innovation Director · Energy group',
    bio_fr: "Pilote de la stratégie d'innovation d'un acteur majeur de l'énergie en Méditerranée.",
    bio_en: 'Leads the innovation strategy of a major Mediterranean energy player.',
    order: 6, country: 'Alger',
    photo_url: _up('1472099645785-5658abf4ff4e', 300, 300, '&crop=faces') },
  { name: 'Nadia Haddad', title_fr: 'Économiste · Conseil supérieur de la finance', title_en: 'Economist · National Finance Council',
    bio_fr: 'Économiste, autrice de référence sur la transition économique algérienne.',
    bio_en: "Economist and reference author on Algeria's economic transition.",
    order: 7, country: 'Alger',
    photo_url: _up('1494790108755-2616b41ce4f5', 300, 300, '&crop=faces') },
  { name: 'Kamel Aït-Mokhtar', title_fr: 'Rédacteur en chef · Hebdomadaire économique', title_en: 'Editor in Chief · Weekly business journal',
    bio_fr: 'Journaliste économique, observateur reconnu du tissu entrepreneurial national.',
    bio_en: 'Business journalist, a long-standing observer of the national entrepreneurial fabric.',
    order: 8, country: 'Alger',
    photo_url: _up('1500648767791-00dcc994a43e', 300, 300, '&crop=faces') }
]

// ---------- Partners & sponsors ----------
const _mkLogo = (text) =>
  `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 80'><text x='120' y='50' text-anchor='middle' font-family='Manrope,system-ui,sans-serif' font-size='16' font-weight='600' letter-spacing='4' fill='%23c9a86a'>${text}</text></svg>`

const partners = [
  { name: 'EVENCIA',             type: 'partner', order: 1, is_active: true, website_url: '#', tier: 'official', logo_url: _mkLogo('EVENCIA') },
  { name: 'MINISTÈRE · ÉCONOMIE',type: 'partner', order: 2, is_active: true, website_url: '#', tier: 'official', logo_url: _mkLogo('MIN. ÉCONOMIE') },
  { name: 'CCI · ALGÉRIE',       type: 'partner', order: 3, is_active: true, website_url: '#', tier: 'official', logo_url: _mkLogo('CCI ALGÉRIE') },
  { name: 'EL WATAN',            type: 'partner', order: 4, is_active: true, website_url: '#', tier: 'media',    logo_url: _mkLogo('EL WATAN') },
  { name: 'LIBERTÉ ÉCO',         type: 'partner', order: 5, is_active: true, website_url: '#', tier: 'media',    logo_url: _mkLogo('LIBERTÉ') },
  { name: 'CANAL ALGÉRIE',       type: 'partner', order: 6, is_active: true, website_url: '#', tier: 'media',    logo_url: _mkLogo('CANAL DZ') },
  { name: 'RADIO ALGER',         type: 'partner', order: 7, is_active: true, website_url: '#', tier: 'media',    logo_url: _mkLogo('RADIO ALGER') },
  { name: 'DZ BUSINESS',         type: 'partner', order: 8, is_active: true, website_url: '#', tier: 'media',    logo_url: _mkLogo('DZ BUSINESS') },
  { name: 'SONATRACH',           type: 'sponsor', order: 1, is_active: true, website_url: '#', logo_url: _mkLogo('SONATRACH') },
  { name: 'CONDOR',              type: 'sponsor', order: 2, is_active: true, website_url: '#', logo_url: _mkLogo('CONDOR') },
  { name: 'DJEZZY',              type: 'sponsor', order: 3, is_active: true, website_url: '#', logo_url: _mkLogo('DJEZZY') },
  { name: 'CEVITAL',             type: 'sponsor', order: 4, is_active: true, website_url: '#', logo_url: _mkLogo('CEVITAL') },
  { name: 'BIOPHARM',            type: 'sponsor', order: 5, is_active: true, website_url: '#', logo_url: _mkLogo('BIOPHARM') },
  { name: 'BNA',                 type: 'sponsor', order: 6, is_active: true, website_url: '#', logo_url: _mkLogo('BNA') }
]

// ---------- News ----------
const news = [
  {
    slug: 'ouverture-candidatures',
    title_fr: 'Ouverture officielle des candidatures de l'édition inaugurale',
    title_en: 'Official opening of applications for the inaugural edition',
    excerpt_fr: 'Le secrétariat des AEI Awards annonce l'ouverture officielle des candidatures pour la première édition, le 18 décembre 2026 à Alger.',
    excerpt_en: 'The AEI Awards Secretariat officially opens applications for the first edition, on December 18, 2026 in Algiers.',
    content_fr: "Le secrétariat des AEI Awards a le plaisir d'annoncer l'ouverture officielle des candidatures pour l'édition inaugurale. Les organisations, talents et institutions algériens sont invités à déposer leur dossier dans l'une des six catégories d'excellence jusqu'au 30 septembre 2026. Le processus est entièrement gratuit, confidentiel et accessible depuis cette plateforme.\n\nUn comité de présélection examinera chaque dossier avant audition devant le jury international. Les finalistes seront annoncés en novembre, et la cérémonie de remise des prix se tiendra le 18 décembre 2026 au Centre International de Conférences d'Alger.",
    content_en: "The AEI Awards Secretariat is pleased to announce the official opening of applications for the inaugural edition. Algerian organisations, talents and institutions are invited to submit their files in one of six categories of excellence until September 30, 2026. The process is entirely free, confidential and accessible from this platform.\n\nA pre-selection committee will review each file before a hearing with the international jury. Finalists will be announced in November, and the awards ceremony will be held on December 18, 2026 at the Algiers International Conference Centre.",
    published_at: '2026-04-12',
    images: [{ id: 'news1', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=450&fit=crop&auto=format&q=80', caption_fr: 'Lancement officiel à Alger', caption_en: 'Official launch in Algiers', order: 1 }]
  },
  {
    slug: 'jury-international',
    title_fr: 'Le jury international des AEI Awards 2026 dévoilé',
    title_en: 'The 2026 AEI Awards international jury revealed',
    excerpt_fr: 'Vingt-quatre personnalités issues de l'entreprise, de la recherche, de la culture et des institutions composent le jury de la première édition.',
    excerpt_en: 'Twenty-four figures from business, research, culture and public institutions make up the jury of the first edition.',
    content_fr: "Les AEI Awards dévoilent la composition complète de leur jury international. Vingt-quatre personnalités, choisies pour leur exigence, leur indépendance et la diversité de leurs parcours, garantiront l'intégrité de la sélection. Aux côtés de figures algériennes reconnues, le jury accueille plusieurs experts internationaux pour ouvrir la lecture des dossiers à l'échelle régionale et mondiale.\n\nChaque dossier fera l'objet d'une double lecture indépendante avant audition. La sélection finale sera annoncée à la mi-novembre.",
    content_en: "The AEI Awards reveal the full composition of their international jury. Twenty-four personalities, chosen for their standards, independence and the diversity of their journeys, will guarantee the integrity of the selection. Alongside well-known Algerian figures, the jury includes several international experts to broaden the reading of files at a regional and global scale.\n\nEach file will receive a double independent reading before a hearing. The final selection will be announced in mid-November.",
    published_at: '2026-05-04',
    images: [{ id: 'news2', url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=450&fit=crop&auto=format&q=80', caption_fr: 'Comité d'orientation des AEI Awards', caption_en: 'AEI Awards advisory committee', order: 1 }]
  },
  {
    slug: 'partenariat-evencia',
    title_fr: 'Evencia confirmé comme partenaire opérateur officiel',
    title_en: 'Evencia confirmed as official operating partner',
    excerpt_fr: "L'agence Evencia opèrera le secrétariat des Awards, la cérémonie de remise des prix et le programme de relations publiques.",
    excerpt_en: 'Evencia will run the Awards Secretariat, the gala ceremony and the public-relations programme.',
    content_fr: "Les AEI Awards confirment le choix de l'agence Evencia comme partenaire opérateur officiel de la première édition. L'agence aura la charge du secrétariat, de la production de la cérémonie du 18 décembre à Alger, ainsi que du programme de relations publiques. Pour les questions liées au règlement et aux candidatures, le secrétariat est joignable à l'adresse comm@evencia.dz.",
    content_en: "The AEI Awards confirm the appointment of the Evencia agency as the official operating partner of the first edition. The agency will be responsible for the Secretariat, the production of the December 18 gala in Algiers, and the public-relations programme. For all enquiries related to the rules and applications, the Secretariat can be reached at comm@evencia.dz.",
    published_at: '2026-06-01',
    images: [{ id: 'news3', url: 'https://images.unsplash.com/photo-1573164574001-518958d9b558?w=800&h=450&fit=crop&auto=format&q=80', caption_fr: "Centre International de Conférences d'Alger", caption_en: 'Algiers International Conference Centre', order: 1 }]
  }
]

// ---------- Vision content ----------
const vision_content = {
  title_fr: 'Une scène nationale, à la mesure des ambitions algériennes.',
  title_en: 'A national stage, equal to Algerian ambitions.',
  content_fr: "Au-delà d'une distinction, les AEI Awards sont une scène : celle qui réunit les femmes, les hommes et les organisations qui font de l'Algérie une terre d'innovation, de rigueur et de fierté. Notre ambition est de bâtir un rendez-vous annuel de référence, exigeant et international.",
  content_en: 'More than a distinction, the AEI Awards are a stage — gathering the women, men and organisations that make Algeria a land of innovation, rigour and pride. Our ambition is to build an annual reference event, exacting and international.',
  image_url: 'https://images.unsplash.com/photo-1557323655-bc8c9c6ca2e5?w=900&h=600&fit=crop&auto=format&q=80',
  pillars: [
    { id: 'i',   h_fr: 'Reconnaître l'excellence', h_en: 'Recognize excellence',
      b_fr: 'Mettre en lumière les parcours, les œuvres et les organisations qui placent la qualité, la rigueur et l'éthique au cœur de leur action.',
      b_en: 'Bring to light the journeys, the work and the organisations that place quality, rigour and ethics at the heart of what they do.' },
    { id: 'ii',  h_fr: 'Inspirer une génération', h_en: 'Inspire a generation',
      b_fr: 'Offrir aux nouvelles générations des modèles concrets, ancrés dans la réalité du pays.',
      b_en: 'Offer the next generation tangible role models, rooted in the reality of the country.' },
    { id: 'iii', h_fr: "Connecter l'écosystème", h_en: 'Connect the ecosystem',
      b_fr: "Réunir entreprises, institutions, médias et talents autour d'une même ambition : faire rayonner l'innovation algérienne.",
      b_en: "Bring companies, institutions, media and talents together around a single ambition: to project Algerian innovation." }
  ],
  quote_fr: '« Récompenser le mérite, c'est tracer un chemin. Donner à voir l'excellence d'aujourd'hui, c'est armer celle de demain. »',
  quote_en: '"To reward merit is to trace a path. To make the excellence of today visible is to arm the excellence of tomorrow."',
  quote_cite_fr: 'Comité d'orientation · AEI Awards',
  quote_cite_en: 'Advisory committee · AEI Awards'
}

// ---------- Site settings ----------
const site_settings = {
  hero_edition_fr: 'Édition 2026 · Alger · 18 décembre',
  hero_edition_en: '2026 Edition · Algiers · December 18',
  hero_title_fr: ['Honorer ceux qui', 'façonnent', 'l'Algérie', 'de demain'],
  hero_title_en: ['Honoring those', 'shaping', 'Algeria's', 'tomorrow'],
  hero_subtitle_fr: 'La distinction nationale qui célèbre l'excellence et l'innovation des entreprises, des talents et des initiatives qui inscrivent l'Algérie sur la scène internationale.',
  hero_subtitle_en: 'The national distinction that celebrates the excellence and innovation of the companies, talents and initiatives writing Algeria onto the international stage.',
  contact_email: 'comm@evencia.dz',
  phone: '+213 (0) 23 00 00 00',
  address_fr: '14, rue des Frères Bouadou\nBir Mourad Raïs, 16000 Alger',
  address_en: '14, rue des Frères Bouadou\nBir Mourad Raïs, 16000 Algiers',
  hours_fr: 'Dim — Jeu · 9h00 — 17h30',
  hours_en: 'Sun — Thu · 9:00 — 17:30',
  ceremony_date_fr: '18.12.2026',
  ceremony_date_en: '12.18.2026',
  deadline_fr: '30.09.2026',
  deadline_en: '09.30.2026'
}

// ---------- Mock applications (admin) ----------
const mock_applications = [
  { id: 'app_001', name: 'Ahmed Benali', email: 'ahmed@techstartup.dz', company: 'Tech Startup DZ', category: 'innovation-tech', status: 'pending', submitted_at: '2026-05-10', message: 'Plateforme SaaS de gestion RH pour PME algériennes.', admin_notes: '' },
  { id: 'app_002', name: 'Fatima Mansour', email: 'fatima@solara.dz', company: 'Solara Energy', category: 'social-impact', status: 'reviewed', submitted_at: '2026-05-08', message: 'Solution d'énergie solaire décentralisée pour zones rurales.', admin_notes: 'Dossier complet, impact territorial fort.' },
  { id: 'app_003', name: 'Karim Zerrougui', email: 'k.zerrougui@biomed.dz', company: 'BioMed Algérie', category: 'entrepreneurial-excellence', status: 'accepted', submitted_at: '2026-05-05', message: 'Production locale de dispositifs médicaux certifiés CE.', admin_notes: 'Finaliste confirmé. Audition prévue le 15 novembre.' },
  { id: 'app_004', name: 'Lina Chérif', email: 'lina@artco.dz', company: 'ArtCo Studio', category: 'young-talent', status: 'rejected', submitted_at: '2026-04-28', message: 'Studio de design graphique avec clients internationaux.', admin_notes: 'Hors critères de la catégorie.' },
  { id: 'app_005', name: 'Omar Boudaoud', email: 'o.boudaoud@digital.dz', company: 'Digital Algérie', category: 'digital-transformation', status: 'pending', submitted_at: '2026-05-12', message: 'Numérisation des procédures administratives communales.', admin_notes: '' },
  { id: 'app_006', name: 'Meriem Lahcen', email: 'meriem@export.dz', company: 'Artisanat DZ Export', category: 'international-outreach', status: 'reviewed', submitted_at: '2026-05-14', message: 'Export de produits artisanaux algériens vers 12 pays.', admin_notes: 'À convoquer en audition.' }
]

// ---------- Mock messages (admin) ----------
const mock_messages = [
  { id: 'msg_001', name: 'Samia Belaid', email: 'samia@press.dz', message: 'Demande de badge presse pour la cérémonie du 18 décembre.', submitted_at: '2026-05-15', read: false },
  { id: 'msg_002', name: 'Youssef Aïssaoui', email: 'y.aissaoui@invest.dz', message: 'Intéressé par un partenariat sponsor pour la 1ère édition. Pouvez-vous m'envoyer le dossier partenaire ?', submitted_at: '2026-05-13', read: true },
  { id: 'msg_003', name: 'Nadia Ferhat', email: 'nadia@univ.dz', message: "Question sur les critères d'éligibilité pour la catégorie Jeune Talent. L'âge est-il calculé à la date de soumission ou à la cérémonie ?", submitted_at: '2026-05-11', read: true }
]

// ---------- Static UI strings (i18n) ----------
const ui_strings = {
  fr: {
    'meta.title': 'AEI Awards — Prix de l'Excellence et de l'Innovation en Algérie',
    'meta.desc': 'AEI Awards — la distinction nationale qui célèbre l'excellence et l'innovation des entreprises, talents et initiatives algériens.',
    'a11y.skip': 'Aller au contenu principal',
    'nav.home': 'Accueil',
    'nav.apply': 'Candidater',
    'nav.contact': 'Contact',
    'nav.cta': 'Candidater',
    'hero.cta1': 'Déposer une candidature',
    'hero.cta2': 'Découvrir les catégories',
    'hero.meta.ceremony': 'Cérémonie',
    'hero.meta.location': 'Lieu',
    'hero.meta.location.v': 'Alger, Algérie',
    'hero.meta.deadline': 'Clôture des dossiers',
    'stats.s1': 'Catégories d'excellence',
    'stats.s2': 'Membres du jury',
    'stats.s3': 'Candidatures attendues',
    'stats.s4': 'Édition · Alger 2026',
    'stats.s3.sup': '+',
    'stats.s4.sup': 're',
    'vision.eyebrow': 'Notre vision',
    'cat.eyebrow': 'Les distinctions',
    'cat.h2': 'Six catégories. Une exigence commune.',
    'cat.lead': 'Chaque catégorie est évaluée par un jury indépendant selon une grille en quatre critères : impact, originalité, exécution et rayonnement.',
    'cat.open': 'Lire la catégorie',
    'cat.close': 'Fermer',
    'news.eyebrow': 'Actualités',
    'news.h2': 'Les dernières nouvelles de l'édition.',
    'news.lead': 'Annonces officielles, partenariats et grandes étapes de la première édition des AEI Awards.',
    'news.read': 'Lire l'article',
    'jury.eyebrow': 'Le jury',
    'jury.h2': 'Un comité d'exigence, à l'image des prix.',
    'jury.lead': 'Vingt-quatre personnalités, issues de l'entreprise, de la recherche, de la culture et des institutions, garantissent la rigueur et l'indépendance de la sélection.',
    'partners.eyebrow': 'Partenaires & sponsors',
    'partners.h2': 'Aux côtés des institutions qui font l'Algérie.',
    'partners.lead': 'Les AEI Awards rassemblent partenaires officiels, médias et sponsors autour d'une ambition commune : donner à l'excellence algérienne la scène qu'elle mérite.',
    'partners.official': 'Partenaires officiels',
    'partners.media': 'Partenaires médias',
    'partners.sponsors': 'Sponsors',
    'partners.cta.h': 'Devenez partenaire de la 1ʳᵉ édition.',
    'partners.cta.b': 'Demander le dossier partenaire',
    'apply.eyebrow': 'Candidatures',
    'apply.h2': 'Déposer un dossier en quelques minutes.',
    'apply.lead': 'Renseignez vos coordonnées, choisissez une catégorie et téléversez votre dossier. Le secrétariat revient vers vous sous 48 heures ouvrées.',
    'apply.steps.s1': 'S'inscrire', 'apply.steps.s1b': 'Coordonnées et catégorie.',
    'apply.steps.s2': 'Déposer le dossier', 'apply.steps.s2b': 'Note d'intention, preuves d'impact, références.',
    'apply.steps.s3': 'Évaluation du jury', 'apply.steps.s3b': 'Double lecture indépendante, puis audition.',
    'apply.steps.s4': 'Cérémonie', 'apply.steps.s4b': 'Soirée de remise des prix, Alger, 18.12.2026.',
    'band.eyebrow': 'Édition 2026',
    'band.h2': 'Votre nom, gravé dans la première édition.',
    'band.lead': 'Les candidatures sont ouvertes jusqu'au 30 septembre 2026. Inscrivez-vous, ou recommandez une organisation qui le mérite.',
    'band.cta1': 'Candidater maintenant', 'band.cta2': 'Recommander un lauréat',
    'contact.eyebrow': 'Contact',
    'contact.h2': 'Parlons de votre projet.',
    'contact.lead': 'Une question sur le règlement, un partenariat, une demande presse ? Notre équipe revient vers vous sous 48 heures ouvrées.',
    'contact.info.h': 'Secrétariat des Awards',
    'contact.info.b': 'Toute correspondance officielle doit être adressée au secrétariat des AEI Awards, opéré par l'agence Evencia.',
    'contact.l.email': 'Email', 'contact.l.phone': 'Téléphone', 'contact.l.addr': 'Adresse', 'contact.l.hours': 'Horaires',
    'form.name': 'Nom complet', 'form.email': 'Email', 'form.phone': 'Téléphone', 'form.company': 'Organisation',
    'form.cat': 'Catégorie', 'form.cat.opt0': '— Sélectionner une catégorie —',
    'form.msg': 'Message', 'form.msg.ph': 'Présentez en quelques lignes votre candidature.',
    'form.file': 'Dossier de candidature', 'form.file.b': 'Déposer un ou plusieurs fichiers',
    'form.file.t': 'ou cliquer pour parcourir', 'form.file.e': 'PDF, DOCX, JPG, PNG · 25 Mo par fichier',
    'form.file.upl': 'Téléversement…', 'form.file.done': 'Téléversé',
    'form.legal': 'En soumettant ce formulaire, vous acceptez que vos données soient utilisées dans le cadre du traitement de votre demande.',
    'form.submit': 'Envoyer ma candidature', 'form.submit.contact': 'Envoyer le message',
    'form.submitting': 'Envoi en cours…',
    'form.err.required': 'Requis', 'form.err.email': 'Email invalide', 'form.err.phone': 'Téléphone invalide',
    'toast.apply.t': 'Candidature envoyée', 'toast.apply.b': 'Le secrétariat des AEI Awards reviendra vers vous sous 48 heures ouvrées.',
    'toast.contact.t': 'Message envoyé', 'toast.contact.b': 'Merci. Notre équipe vous répond rapidement.',
    'foot.about': 'La distinction nationale qui célèbre l'excellence et l'innovation des entreprises, talents et initiatives algériens. Édition inaugurale, Alger, 2026.',
    'foot.h1': 'Navigation', 'foot.h2': 'Pratique', 'foot.h3': 'Suivre',
    'foot.l.vision': 'Vision', 'foot.l.cats': 'Catégories', 'foot.l.jury': 'Jury', 'foot.l.partners': 'Partenaires',
    'foot.l.reg': 'Règlement', 'foot.l.faq': 'FAQ', 'foot.l.press': 'Espace presse',
    'foot.l.mentions': 'Mentions légales', 'foot.l.privacy': 'Confidentialité',
    'foot.copy': '© 2026 AEI Awards — Algeria Excellence & Innovation Awards. Tous droits réservés.',
    'foot.designed': 'Designed & developed by ',
    'dialog.published': 'Publié le',
    'common.close': 'Fermer'
  },
  en: {
    'meta.title': 'AEI Awards — Algeria Excellence & Innovation Awards',
    'meta.desc': 'AEI Awards — the national distinction celebrating excellence and innovation across Algerian companies, talents and initiatives.',
    'a11y.skip': 'Skip to main content',
    'nav.home': 'Home', 'nav.apply': 'Apply', 'nav.contact': 'Contact', 'nav.cta': 'Apply',
    'hero.cta1': 'Submit your application', 'hero.cta2': 'Explore the categories',
    'hero.meta.ceremony': 'Ceremony', 'hero.meta.location': 'Location',
    'hero.meta.location.v': 'Algiers, Algeria', 'hero.meta.deadline': 'Application deadline',
    'stats.s1': 'Categories of excellence', 'stats.s2': 'Jury members',
    'stats.s3': 'Expected applications', 'stats.s4': 'Edition · Algiers 2026',
    'stats.s3.sup': '+', 'stats.s4.sup': 'st',
    'vision.eyebrow': 'Our vision',
    'cat.eyebrow': 'The distinctions', 'cat.h2': 'Six categories. One shared standard.',
    'cat.lead': 'Each category is judged by an independent panel against a four-criterion grid: impact, originality, execution and reach.',
    'cat.open': 'Read the category', 'cat.close': 'Close',
    'news.eyebrow': 'News', 'news.h2': 'The latest from the edition.',
    'news.lead': 'Official announcements, partnerships and milestones from the first AEI Awards edition.',
    'news.read': 'Read the article',
    'jury.eyebrow': 'The jury', 'jury.h2': 'A committee of standards, in the image of the prize.',
    'jury.lead': 'Twenty-four personalities from business, research, culture and public institutions guarantee the rigour and independence of the selection.',
    'partners.eyebrow': 'Partners & sponsors', 'partners.h2': 'Alongside the institutions that build Algeria.',
    'partners.lead': 'The AEI Awards bring together official partners, media and sponsors around a shared ambition: to give Algerian excellence the stage it deserves.',
    'partners.official': 'Official partners', 'partners.media': 'Media partners', 'partners.sponsors': 'Sponsors',
    'partners.cta.h': 'Become a partner of the 1st edition.',
    'partners.cta.b': 'Request the partnership brief',
    'apply.eyebrow': 'Applications', 'apply.h2': 'Submit your file in a few minutes.',
    'apply.lead': 'Fill in your details, choose a category and upload your file. The Secretariat gets back to you within 48 working hours.',
    'apply.steps.s1': 'Register', 'apply.steps.s1b': 'Contact details and category.',
    'apply.steps.s2': 'Submit the file', 'apply.steps.s2b': 'Statement of intent, proof of impact, references.',
    'apply.steps.s3': 'Jury evaluation', 'apply.steps.s3b': 'Double independent reading, then hearing.',
    'apply.steps.s4': 'Ceremony', 'apply.steps.s4b': 'Awards gala, Algiers, 12.18.2026.',
    'band.eyebrow': '2026 Edition', 'band.h2': 'Your name, engraved on the first edition.',
    'band.lead': 'Applications are open until September 30, 2026. Apply, or nominate an organisation that deserves it.',
    'band.cta1': 'Apply now', 'band.cta2': 'Nominate a laureate',
    'contact.eyebrow': 'Contact', 'contact.h2': "Let's talk about your project.",
    'contact.lead': 'A question about the rules, a partnership, a press request? Our team gets back to you within 48 working hours.',
    'contact.info.h': 'Awards Secretariat',
    'contact.info.b': 'All official correspondence should be addressed to the AEI Awards Secretariat, operated by the Evencia agency.',
    'contact.l.email': 'Email', 'contact.l.phone': 'Phone', 'contact.l.addr': 'Address', 'contact.l.hours': 'Hours',
    'form.name': 'Full name', 'form.email': 'Email', 'form.phone': 'Phone', 'form.company': 'Organization',
    'form.cat': 'Category', 'form.cat.opt0': '— Select a category —',
    'form.msg': 'Message', 'form.msg.ph': 'Briefly introduce your application.',
    'form.file': 'Application file', 'form.file.b': 'Drop one or more files',
    'form.file.t': 'or click to browse', 'form.file.e': 'PDF, DOCX, JPG, PNG · 25 MB per file',
    'form.file.upl': 'Uploading…', 'form.file.done': 'Uploaded',
    'form.legal': 'By submitting this form you agree that your data will be used to process your request.',
    'form.submit': 'Send my application', 'form.submit.contact': 'Send message',
    'form.submitting': 'Sending…',
    'form.err.required': 'Required', 'form.err.email': 'Invalid email', 'form.err.phone': 'Invalid phone',
    'toast.apply.t': 'Application sent', 'toast.apply.b': 'The AEI Awards Secretariat will reach out within 48 working hours.',
    'toast.contact.t': 'Message sent', 'toast.contact.b': 'Thank you. Our team will respond shortly.',
    'foot.about': 'The national distinction celebrating excellence and innovation across Algerian companies, talents and initiatives. Inaugural edition, Algiers, 2026.',
    'foot.h1': 'Navigation', 'foot.h2': 'Resources', 'foot.h3': 'Follow',
    'foot.l.vision': 'Vision', 'foot.l.cats': 'Categories', 'foot.l.jury': 'Jury', 'foot.l.partners': 'Partners',
    'foot.l.reg': 'Rules', 'foot.l.faq': 'FAQ', 'foot.l.press': 'Press room',
    'foot.l.mentions': 'Legal notice', 'foot.l.privacy': 'Privacy',
    'foot.copy': '© 2026 AEI Awards — Algeria Excellence & Innovation Awards. All rights reserved.',
    'foot.designed': 'Designed & developed by ',
    'dialog.published': 'Published on',
    'common.close': 'Close'
  }
}

export const AEI_DATA = {
  award_categories, jury_members, partners, news, vision_content,
  site_settings, ui_strings, mock_applications, mock_messages
}
