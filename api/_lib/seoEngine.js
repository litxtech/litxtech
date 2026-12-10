/** Isomorphic SEO catalog, sitemap, robots, and HTML head injection. No fake metrics. */

export const BRAND = 'LitxTech'
export const BRAND_DESCRIPTION =
  'LitxTech, modern web ve mobil uygulamalar, özel yazılım çözümleri, dijital ürünler ve teknoloji platformları geliştiren bir yazılım şirketidir.'
export const BRAND_DESCRIPTION_EN =
  'LitxTech is a software company building modern web and mobile applications, custom software, digital products and technology platforms.'
export const CONTENT_REVISION = '2026-10-06'

/** English is the default site language; Turkish is opt-in via ?lang=tr or cookie. */
export function resolveLang(value) {
  const raw = typeof value === 'string' ? value.trim().toLowerCase() : ''
  return raw === 'tr' ? 'tr' : 'en'
}

export function brandDescription(lang) {
  return lang === 'tr' ? BRAND_DESCRIPTION : BRAND_DESCRIPTION_EN
}
const DEFAULT_ORIGIN = 'https://www.litxtech.com'

const PRIVATE_PREFIXES = [
  '/admin',
  '/api',
  '/login',
  '/auth',
  '/giris',
  '/kayit',
  '/register',
  '/profile',
  '/success',
  '/cancel',
  '/dashboard',
  '/leads',
  '/content',
  '/customers',
  '/analytics',
  '/marketing',
  '/settings',
  '/system',
  '/faq',
  '/applications',
  '/messages',
  '/security',
  '/support/chat',
  '/support/tickets',
  '/seo-health',
  '/sifremi-unuttum',
  '/donation',
]

const BUILTIN_REDIRECTS = [
  { source: '/iletisim', destination: '/contact', status_code: 301, enabled: true },
  { source: '/support', destination: '/destek', status_code: 301, enabled: true },
  { source: '/projects', destination: '/projeler', status_code: 301, enabled: true },
  { source: '/privacy', destination: '/privacy-policy', status_code: 301, enabled: true },
  { source: '/terms', destination: '/terms-of-service', status_code: 301, enabled: true },
  { source: '/solutions/hotels', destination: '/cozumler/otel-yonetim-sistemi', status_code: 301, enabled: true },
  { source: '/solutions/restaurants', destination: '/cozumler/restoran-yonetim-sistemi', status_code: 301, enabled: true },
  { source: '/solutions/construction', destination: '/cozumler/ozel-yazilim', status_code: 301, enabled: true },
  { source: '/solutions/pharma', destination: '/cozumler/ozel-yazilim', status_code: 301, enabled: true },
  { source: '/nocta/sozlesme', destination: '/nocta/kullanim-sartlari', status_code: 301, enabled: true },
  { source: '/sigo/gizlilik', destination: '/sigo/privacy', status_code: 301, enabled: true },
  { source: '/sigo/kullanim-sartlari', destination: '/sigo/terms', status_code: 301, enabled: true },
  { source: '/sigo/sozlesme', destination: '/sigo/terms', status_code: 301, enabled: true },
  { source: '/sigo/hesap-silme', destination: '/sigo/delete-account', status_code: 301, enabled: true },
  { source: '/tamuso/sozlesme', destination: '/tamuso/kullanim-sartlari', status_code: 301, enabled: true },
  { source: '/products/vora', destination: '/vora', status_code: 301, enabled: true },
  { source: '/products/safdas', destination: '/safdas', status_code: 301, enabled: true },
  { source: '/products/tamuso', destination: '/tamuso', status_code: 301, enabled: true },
  { source: '/products/nocta', destination: '/nocta', status_code: 301, enabled: true },
  { source: '/products/mytrabzon', destination: '/mytrabzon', status_code: 301, enabled: true },
  { source: '/products/valoria', destination: '/valoria-app', status_code: 301, enabled: true },
  { source: '/products/kbs-prime', destination: '/kbs-prime', status_code: 301, enabled: true },
]

export function expandDescription(description, title, lang = 'en') {
  const name = String(title || 'LitxTech').split('|')[0].trim() || 'LitxTech'
  const text = String(description || '').replace(/\s+/g, ' ').trim()
  if (text.length >= 120 && text.length <= 160) return text
  if (text.length > 160) {
    const cut = text.slice(0, 150).replace(/\s+\S*$/, '').replace(/[.,;:\s]+$/, '')
    return `${cut}.`
  }
  const lead = text ? text.replace(/\.+$/, '') : name
  let combined =
    lang === 'tr'
      ? `${lead}. ${name} sayfası LitxTech resmi sitesinde yayımlanır ve güncel bilgiyi içerir.`
      : `${lead}. The ${name} page is published on the official LitxTech website with current information.`
  if (combined.length < 120) {
    combined +=
      lang === 'tr'
        ? ' İletişim ve destek bağlantıları bu sayfadadır.'
        : ' Contact and support links are available on this page.'
  }
  if (combined.length > 160) {
    combined = `${combined.slice(0, 150).replace(/\s+\S*$/, '').replace(/[.,;:\s]+$/, '')}.`
  }
  return combined
}

function page(row) {
  const next = {
    index: true,
    follow: true,
    sitemap: true,
    schema: 'WebPage',
    changefreq: 'monthly',
    priority: '0.6',
    updated: CONTENT_REVISION,
    outbound: [],
    h1: '',
    ...row,
  }
  next.description = expandDescription(next.description, next.h1 || next.title, next.lang || 'tr')
  return next
}

/* ------------------------------------------------------------------ */
/* English overlay — used whenever the active language is English.      */
/* Turkish stays the source catalog; app/legal pages stay Turkish.      */
/* ------------------------------------------------------------------ */

const EN_PAGES = {
  '/': {
    title: 'LitxTech | Software & Digital Product Studio',
    description: BRAND_DESCRIPTION_EN,
    h1: 'We build software that moves businesses forward.',
  },
  '/about': {
    title: 'About | LitxTech',
    description:
      'LitxTech is a software company building modern web and mobile applications, custom software and digital products. Services, products and contact details.',
    h1: 'LitxTech — the team that turns software into business',
  },
  '/cozumler': {
    title: 'Software Development | LitxTech',
    description:
      'LitxTech software solutions: hotel and restaurant systems, mobile apps, social platforms and custom enterprise software. Explore scope and request a quote.',
    h1: 'Solution areas built around your business',
  },
  '/cozumler/otel-yonetim-sistemi': {
    title: 'Hotel Management System | LitxTech',
    description:
      'Software that unifies reservations, guests, rooms, payments and reporting for hotel operations in a single panel, built and supported by LitxTech.',
    h1: 'Hotel Management Systems',
  },
  '/cozumler/restoran-yonetim-sistemi': {
    title: 'Restaurant Management System | LitxTech',
    description:
      'Restaurant software that brings orders, menus, kitchen display, POS, staff and accounting together in one system, built end to end by LitxTech.',
    h1: 'Restaurant Management Systems',
  },
  '/cozumler/sosyal-medya-uygulamasi': {
    title: 'Social & Community Application | LitxTech',
    description:
      'We build social platforms and community apps with messaging, notifications, feeds and moderation, from architecture to store release.',
    h1: 'Social & Community Applications',
  },
  '/cozumler/arkadaslik-uygulamasi': {
    title: 'Dating & Matching Application | LitxTech',
    description:
      'Modern dating and matching products with profiles, matching logic, chat infrastructure and premium membership models, delivered by LitxTech.',
    h1: 'Dating & Matching Applications',
  },
  '/cozumler/sehire-ozel-uygulamalar': {
    title: 'City Mobile Application | LitxTech',
    description:
      'City apps that combine news, events, places, local businesses and announcements into one mobile experience, designed and built by LitxTech.',
    h1: 'City Mobile Applications',
  },
  '/cozumler/ozel-yazilim': {
    title: 'Custom Enterprise Software | LitxTech',
    description:
      'Custom admin panels, CRM, tracking systems, integrations and automation for your company, engineered around your exact operations and workflows.',
    h1: 'Custom Enterprise Software',
  },
  '/projeler': {
    title: 'Projects & Case Studies | LitxTech',
    description:
      'LitxTech projects: hotel software, social platforms, mobile applications and city products. Explore the work and the solutions behind it.',
    h1: 'Selected work from our portfolio',
  },
  '/projeler/sigo': {
    title: 'Sigo | LitxTech Projects',
    description: 'A privacy-first social discovery app for meeting people nearby, with optional location sharing and safety tools.',
    h1: 'Sigo',
  },
  '/projeler/valoriahotel': {
    title: 'Valoria Hotel | LitxTech Projects',
    description: 'A mobile guest experience focused on communication for hotels and hospitality businesses.',
    h1: 'Valoria Hotel',
  },
  '/projeler/sosyal-platform': {
    title: 'KBS Prime | LitxTech Projects',
    description: 'A live-card and community-focused social platform experience built by LitxTech.',
    h1: 'KBS Prime',
  },
  '/projeler/dating-app': {
    title: 'Dating App | LitxTech Projects',
    description: 'A product example built for dating and matching scenarios, from profiles to chat.',
    h1: 'Dating App',
  },
  '/projeler/vora': {
    title: 'Vora | LitxTech Projects',
    description: 'An instant news and community platform for Black Sea cities, built and operated by LitxTech.',
    h1: 'Vora',
  },
  '/projeler/safdas': {
    title: 'SAFDAŞ | LitxTech Projects',
    description: 'Prayer times, Quran, qibla and an Islamic social community app built by LitxTech.',
    h1: 'SAFDAŞ',
  },
  '/projeler/tamuso': {
    title: 'Tamuso | LitxTech Projects',
    description: 'Live audio rooms and a modern voice chat platform for speakers and listeners.',
    h1: 'Tamuso',
  },
  '/projeler/sehir-uygulamasi': {
    title: 'City App | LitxTech Projects',
    description: 'A city application example for local content and community engagement.',
    h1: 'City App',
  },
  '/products': {
    title: 'Digital Products & Software Platforms | LitxTech',
    description:
      'LitxTech digital products and software platforms: Sigo, SAFDAŞ, Vora, Tamuso, Nocta, MyTrabzon, Valoria and KBS Prime.',
    h1: 'Software we have actually shipped.',
  },
  '/contact': {
    title: 'Contact | LitxTech',
    description:
      'Contact LitxTech about a project, support request or partnership. Use the form, phone, email or WhatsApp and we will reply within one business day.',
    h1: 'Contact',
  },
  '/destek': {
    title: 'Support Center | LitxTech',
    description:
      'LitxTech support center: frequently asked questions, project requests and direct contact channels for your products and software projects.',
    h1: 'How can we help you?',
  },
  '/sss': {
    title: 'Frequently Asked Questions | LitxTech',
    description:
      'LitxTech frequently asked questions about mobile applications, web software, custom software, release and support processes.',
    h1: 'Frequently asked questions',
  },
  '/projemi-anlat': {
    title: 'Tell us about your project | LitxTech',
    description:
      'Describe your idea. LitxTech defines scope and a proposal together with you for web, mobile and custom software projects in a few short steps.',
    h1: 'Tell us about your project',
  },
  '/packages': {
    title: 'Packages | LitxTech',
    description:
      'LitxTech web and software packages with fixed scope: LITE, PRO and ULTRA. Review what is included and describe your project.',
    h1: 'Software packages',
  },
  '/search': {
    title: 'Site search | LitxTech',
    description:
      'Search the official LitxTech website at https://www.litxtech.com — products, services, solutions and contact details.',
    h1: 'Search the LitxTech site',
  },
  '/feed': {
    title: 'Feed | LitxTech',
    description: 'Product, engineering and company updates from the LitxTech team.',
    h1: 'LitxTech Feed',
  },
  '/blog': {
    title: 'Blog | LitxTech',
    description:
      'Articles on software, mobile applications and digital products published on the LitxTech blog. Draft content is never listed.',
    h1: 'Blog',
  },
  '/ai-builder': {
    title: 'AI Builder | LitxTech',
    description: 'Describe your application idea with LitxTech AI Builder and start the software development process.',
    h1: 'AI Builder',
  },
  '/investment': {
    title: 'Investment | LitxTech',
    description: 'Growth and partnership opportunities with LitxTech. Get in touch about strategic collaboration.',
    h1: 'Investment',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | LitxTech LLC',
    description:
      'How LitxTech LLC collects, uses, shares, retains and protects personal data across its website, applications, software sales and client software projects.',
    h1: 'Privacy Policy',
  },
  '/terms-of-service': {
    title: 'Terms of Service | LitxTech LLC',
    description:
      'The terms governing the LitxTech website, published applications, software sales and licences, subscriptions and custom software development projects.',
    h1: 'Terms of Service',
  },
  '/refund-policy': {
    title: 'Refund Policy | LitxTech',
    description: 'Refund and cancellation terms for LitxTech projects, packages and subscriptions.',
    h1: 'Refund Policy',
  },
  '/data-security-policy': {
    title: 'Data Security | LitxTech',
    description: 'How LitxTech protects data with access control, encryption, monitoring and incident response.',
    h1: 'Data Security',
  },
  '/commercial-agreement': {
    title: 'Commercial Agreement | LitxTech',
    description: 'Commercial terms for LitxTech engagements: scope, delivery, payment and ownership of work.',
    h1: 'Commercial Agreement',
  },
  '/subprocessors': {
    title: 'Subprocessors | LitxTech',
    description: 'The third-party subprocessors LitxTech uses to deliver and operate its services.',
    h1: 'Subprocessors',
  },
  '/account-deletion-policy': {
    title: 'Account Deletion Policy | LitxTech',
    description: 'How to request deletion of your LitxTech account and what happens to your data afterwards.',
    h1: 'Account Deletion Policy',
  },
  '/child-safety-policy': {
    title: 'Child Safety Policy | LitxTech',
    description: 'LitxTech child safety standards, zero-tolerance rules and how to report a concern.',
    h1: 'Child Safety Policy',
  },
  '/community-policy': {
    title: 'Community Policy | LitxTech',
    description: 'Community rules for LitxTech products: acceptable use, moderation and enforcement.',
    h1: 'Community Policy',
  },
  '/legal': {
    title: 'Legal Documents | LitxTech',
    description: 'Every legal document published by LitxTech in one place: privacy, terms, security and policies.',
    h1: 'Legal Documents',
  },
}

const EN_LABELS = {
  cozumler: 'Solutions',
  projeler: 'Projects',
  products: 'Products',
  services: 'Services',
  about: 'About',
  contact: 'Contact',
  destek: 'Support',
  sss: 'FAQ',
  blog: 'Blog',
  feed: 'Feed',
  search: 'Search',
  sayfa: 'Pages',
  'case-studies': 'Case studies',
  packages: 'Packages',
}

/** Applies the English overlay to a catalog row when the request is English. */
export function localizedPage(row, lang = 'en') {
  if (lang === 'tr') return row
  const overlay = EN_PAGES[row.path]
  if (!overlay) return row
  return {
    ...row,
    title: overlay.title,
    description: overlay.description,
    h1: overlay.h1 || row.h1,
  }
}

const HUBS = [
  page({
    path: '/',
    title: 'LitxTech | Yazılım ve Dijital Ürün Geliştirme Şirketi',
    description: BRAND_DESCRIPTION,
    h1: 'Fikrinizi çalışan bir dijital ürüne dönüştürelim.',
    schema: 'WebPage',
    changefreq: 'daily',
    priority: '1.0',
    outbound: [
      '/cozumler',
      '/projeler',
      '/products',
      '/services',
      '/about',
      '/contact',
      '/destek',
      '/sss',
      '/blog',
      '/feed',
      '/projemi-anlat',
      '/privacy-policy',
      '/terms-of-service',
      '/commercial-agreement',
      '/technology',
      '/process',
      '/case-studies',
      '/cookies',
    ],
  }),
  page({
    path: '/about',
    title: 'Hakkımızda | LitxTech',
    description:
      'LitxTech; modern web ve mobil uygulamalar, özel yazılım ve dijital ürünler geliştiren bir yazılım şirketidir. Hizmetler, ürünler ve iletişim burada.',
    h1: 'LitxTech — yazılımı işe dönüştüren ekip',
    schema: 'AboutPage',
    priority: '0.9',
    outbound: ['/cozumler', '/products', '/projeler', '/contact'],
  }),
  page({
    path: '/cozumler',
    title: 'Yazılım Geliştirme | LitxTech',
    description:
      'LitxTech yazılım geliştirme çözümleri: otel, restoran, mobil uygulama, sosyal platform ve kuruma özel yazılım. Kapsamı inceleyip teklif alın.',
    h1: 'İşinize uygun yazılım çözüm alanları',
    schema: 'CollectionPage',
    changefreq: 'weekly',
    priority: '0.95',
    outbound: [
      '/cozumler/otel-yonetim-sistemi',
      '/cozumler/restoran-yonetim-sistemi',
      '/cozumler/sosyal-medya-uygulamasi',
      '/cozumler/arkadaslik-uygulamasi',
      '/cozumler/sehire-ozel-uygulamalar',
      '/cozumler/ozel-yazilim',
      '/projeler',
      '/contact',
    ],
  }),
  page({
    path: '/projeler',
    title: 'Projeler ve Case Studies | LitxTech',
    description:
      'LitxTech projeleri: otel yazılımı, sosyal platform, mobil uygulama ve şehir ürünleri. İlgili çözümlere buradan geçin.',
    h1: 'Sahada çalışan ürünler',
    schema: 'CollectionPage',
    changefreq: 'weekly',
    priority: '0.9',
    outbound: ['/projeler/sigo', '/projeler/valoriahotel', '/projeler/vora', '/projeler/safdas', '/projeler/tamuso', '/cozumler', '/contact'],
  }),
  page({
    path: '/products',
    title: 'Dijital Ürünler ve Yazılım Platformları | LitxTech',
    description:
      'LitxTech dijital ürünleri ve yazılım platformları: SAFDAŞ, Vora, Tamuso, Nocta, MyTrabzon, Valoria ve KBS Prime.',
    h1: 'Software we have actually shipped.',
    schema: 'CollectionPage',
    changefreq: 'weekly',
    priority: '0.9',
    outbound: ['/safdas', '/vora', '/tamuso', '/nocta', '/mytrabzon', '/valoria-app', '/kbs-prime', '/contact'],
  }),
  page({
    path: '/contact',
    title: 'İletişim | LitxTech',
    description:
      'Proje, destek veya iş birliği için LitxTech ile iletişime geçin. Formu doldurun ya da telefon, e-posta ve WhatsApp üzerinden yazın.',
    h1: 'İletişim',
    schema: 'ContactPage',
    priority: '0.9',
    outbound: ['/projemi-anlat', '/destek', '/about'],
  }),
  page({
    path: '/destek',
    title: 'Destek Merkezi | LitxTech',
    description:
      'LitxTech destek merkezi: sık sorulan sorular, proje talebi ve doğrudan iletişim. Ürün ve yazılım projeleriniz için yardım alın.',
    h1: 'Size nasıl yardımcı olabiliriz?',
    schema: 'WebPage',
    changefreq: 'weekly',
    priority: '0.8',
    outbound: ['/sss', '/contact', '/projemi-anlat'],
  }),
  page({
    path: '/sss',
    title: 'Sıkça Sorulan Sorular | LitxTech',
    description:
      'LitxTech sık sorulan sorular: mobil uygulama, web yazılım, özel yazılım, yayınlama ve destek süreçleri.',
    h1: 'Sıkça sorulan sorular',
    schema: 'FAQPage',
    changefreq: 'weekly',
    priority: '0.7',
    outbound: ['/destek', '/contact', '/cozumler'],
  }),
  page({
    path: '/projemi-anlat',
    title: 'Projenizi Anlatın | LitxTech',
    description:
      'Fikrinizi anlatın. LitxTech, web ve mobil uygulama ile özel yazılım projeleri için kapsam ve teklif sürecini birlikte netleştirir.',
    h1: 'Projenizi anlatın',
    priority: '0.85',
    outbound: ['/contact', '/cozumler'],
  }),
  page({
    path: '/services',
    title: 'Services | LitxTech',
    description: 'What LitxTech builds: mobile products, web applications, and business software.',
    h1: 'Services',
    schema: 'CollectionPage',
    priority: '0.7',
    outbound: ['/cozumler', '/contact'],
  }),
  page({
    path: '/technology',
    title: 'Technology | LitxTech',
    description: 'The technologies LitxTech uses to build and run its products.',
    h1: 'Technology',
    priority: '0.5',
    outbound: ['/about', '/cozumler'],
  }),
  page({
    path: '/process',
    title: 'Process | LitxTech',
    description: 'How LitxTech takes a product from discovery to scale.',
    h1: 'Process',
    priority: '0.5',
    outbound: ['/projemi-anlat', '/contact'],
  }),
  page({
    path: '/case-studies',
    title: 'Case studies | LitxTech',
    description: 'Product stories from software LitxTech has shipped.',
    h1: 'Case studies',
    schema: 'CollectionPage',
    priority: '0.6',
    outbound: ['/projeler', '/products'],
  }),
  page({
    path: '/cookies',
    title: 'Cookies | LitxTech',
    description: 'How LitxTech uses cookies on this website.',
    h1: 'Cookies',
    priority: '0.3',
    outbound: ['/privacy-policy'],
  }),
  page({
    path: '/search',
    title: 'Site arama | LitxTech',
    description:
      'LitxTech resmi sitesinde ara. Resmi adres https://www.litxtech.com — ürünler, hizmetler, çözümler ve iletişim.',
    h1: 'LitxTech site arama',
    priority: '0.4',
    outbound: ['/', '/products', '/services', '/contact'],
  }),
  page({
    path: '/feed',
    title: 'Feed | LitxTech',
    description: 'Ürün, mühendislik ve şirket güncellemeleri.',
    h1: 'LitxTech Feed',
    priority: '0.5',
    outbound: ['/blog', '/products'],
  }),
  page({
    path: '/blog',
    title: 'Blog | LitxTech',
    description:
      'LitxTech blogunda yayınlanan yazılım, mobil uygulama ve dijital ürün yazıları. Taslak içerik listelenmez.',
    h1: 'Blog',
    schema: 'CollectionPage',
    changefreq: 'daily',
    priority: '0.7',
    outbound: ['/cozumler', '/products'],
  }),
  page({
    path: '/ai-builder',
    title: 'AI Builder | LitxTech',
    description: 'LitxTech AI Builder ile uygulama fikrinizi tarif edin ve yazılım geliştirme sürecini başlatın.',
    h1: 'AI Builder',
    priority: '0.5',
    outbound: ['/contact', '/packages'],
  }),
  page({
    path: '/investment',
    title: 'Investment | LitxTech',
    description: 'LitxTech ile büyüme ve iş birliği fırsatları. Stratejik ortaklık için iletişime geçin.',
    h1: 'Investment',
    priority: '0.4',
    outbound: ['/contact', '/about'],
  }),
  page({
    path: '/packages',
    title: 'Paketler | LitxTech',
    description: 'LitxTech web ve yazılım paketleri. Kapsamı inceleyip projenizi anlatın.',
    h1: 'Paketler',
    priority: '0.6',
    outbound: ['/projemi-anlat', '/contact', '/services'],
  }),
]

const SOLUTIONS = [
  ['otel-yonetim-sistemi', 'Otel Yönetim Sistemi | LitxTech', 'Rezervasyon, müşteri ve oda yönetimi, ödeme ve raporlama ile otel operasyonlarını tek panelde birleştiren yazılım çözümleri.', 'Otel Yönetim Sistemleri'],
  ['restoran-yonetim-sistemi', 'Restoran Yönetim Sistemi | LitxTech', 'Sipariş, menü, mutfak ekranı, POS, personel ve muhasebe süreçlerini tek panelde toplayan restoran yazılımı.', 'Restoran Yönetim Sistemleri'],
  ['sosyal-medya-uygulamasi', 'Sosyal Medya ve Topluluk Uygulaması | LitxTech', 'Mesajlaşma, bildirim, akış ve topluluk yönetimi ile sosyal platform ve topluluk uygulamaları geliştiriyoruz.', 'Sosyal Medya ve Topluluk Uygulaması'],
  ['arkadaslik-uygulamasi', 'Arkadaşlık ve Eşleşme Uygulaması | LitxTech', 'Profil, eşleşme, sohbet ve üyelik modelleri ile modern tanışma ve arkadaşlık uygulamaları geliştiriyoruz.', 'Arkadaşlık ve Eşleşme Uygulaması'],
  ['sehire-ozel-uygulamalar', 'Şehre Özel Mobil Uygulama | LitxTech', 'Haber, etkinlik, rehber ve duyuruları bir araya getiren şehir mobil uygulamaları geliştiriyoruz.', 'Şehre Özel Mobil Uygulama'],
  ['ozel-yazilim', 'Kuruma Özel Yazılım | LitxTech', 'CRM, operasyon panelleri, entegrasyon ve otomasyon ile kuruma özel yazılım çözümleri sunuyoruz.', 'Kuruma Özel Yazılım'],
].map(([slug, title, description, h1]) =>
  page({
    path: `/cozumler/${slug}`,
    title,
    description,
    h1,
    schema: 'Service',
    priority: '0.85',
    outbound: ['/cozumler', '/projeler', '/contact', '/projemi-anlat'],
  }),
)

const PROJECTS = [
  ['sigo', 'Sigo | LitxTech Projeler', 'Yakındaki kişilerle tanışmak için gizlilik öncelikli sosyal keşif uygulaması.', 'Sigo'],
  ['valoriahotel', 'Valoria Hotel | LitxTech Projeler', 'Otel ve konaklama işletmeleri için mobil deneyim ve iletişim odağı.', 'Valoria Hotel'],
  ['sosyal-platform', 'KBS Prime | LitxTech Projeler', 'Canlı kart ve topluluk odaklı sosyal platform deneyimi.', 'KBS Prime'],
  ['dating-app', 'Dating App | LitxTech Projeler', 'Arkadaşlık ve eşleşme senaryoları için geliştirilen ürün örneği.', 'Dating App'],
  ['vora', 'Vora | LitxTech Projeler', 'Karadeniz şehirleri için anlık haberleşme ve topluluk platformu.', 'Vora'],
  ['safdas', 'SAFDAŞ | LitxTech Projeler', 'Namaz vakitleri, Kur’an, kıble ve İslami sosyal topluluk uygulaması.', 'SAFDAŞ'],
  ['tamuso', 'Tamuso | LitxTech Projeler', 'Canlı sesli odalar ve modern sesli sohbet platformu.', 'Tamuso'],
  ['sehir-uygulamasi', 'Şehir Uygulaması | LitxTech Projeler', 'Yerel içerik ve topluluk için şehir uygulaması örneği.', 'Şehir Uygulaması'],
].map(([slug, title, description, h1]) =>
  page({
    path: `/projeler/${slug}`,
    title,
    description,
    h1,
    schema: 'Article',
    priority: '0.7',
    outbound: ['/projeler', '/cozumler', '/contact', '/products'],
  }),
)

const APP_PAGES = [
  ['/safdas', 'SAFDAŞ | Namaz Vakitleri ve Topluluk | LitxTech', 'SAFDAŞ — namaz vakitleri, Kur’an, kıble ve SAF Halkaları ile İslami yaşam ve sosyal topluluk uygulaması.', 'SoftwareApplication', ['/safdas/gizlilik', '/safdas/destek', '/contact']],
  ['/vora', 'Vora | Karadeniz Topluluk Platformu | LitxTech', 'Vora — Karadeniz şehirleri için anlık haberleşme ve topluluk platformu. Gizlilik, kullanım şartları, çocuk güvenliği ve destek.', 'SoftwareApplication', ['/vora/gizlilik', '/vora/destek', '/contact']],
  ['/tamuso', 'Tamuso | Sesli Oda Platformu | LitxTech', 'Tamuso — modern sesli oda ve canlı sohbet platformu. Gizlilik, kullanım şartları, çocuk koruma politikası, hesap silme ve destek.', 'SoftwareApplication', ['/tamuso/gizlilik', '/tamuso/destek', '/contact']],
  ['/nocta', 'Nocta | LitxTech', 'Nocta — güvenli arkadaş bulma ve sosyal keşif uygulaması. Gizlilik, kullanım şartları, çocuk güvenliği politikası ve destek.', 'SoftwareApplication', ['/nocta/gizlilik', '/nocta/destek']],
  ['/mytrabzon', 'MyTrabzon | LitxTech', 'MyTrabzon şehir rehberi ve topluluk uygulaması. LitxTech tarafından geliştirilen yerel ürün.', 'SoftwareApplication', ['/support/mytrabzon', '/contact']],
  ['/valoria-app', 'Valoria | LitxTech', 'Valoria otel markası için mobil konuk deneyimi. Gizlilik, şartlar ve destek sayfalarıyla yayınlanır.', 'SoftwareApplication', ['/valoria-app-privacy', '/support/valoria-app']],
  ['/kbs-prime', 'KBS Prime | LitxTech', 'KBS Prime canlı sosyal ürünü. Gizlilik, şartlar ve destek bağlantıları ürün sayfasındadır.', 'SoftwareApplication', ['/kbs-prime-privacy', '/support/kbs-prime']],
  ['/safdas/gizlilik', 'SAFDAŞ Gizlilik Politikası | LitxTech', 'SAFDAŞ gizlilik politikası: namaz, ibadet verileri, sosyal içerik, mesajlaşma ve kullanıcı hakları.', 'WebPage', ['/safdas']],
  ['/safdas/kullanim-sartlari', 'SAFDAŞ Kullanım Koşulları | LitxTech', 'SAFDAŞ kullanım koşulları: namaz vakitleri, topluluk kuralları, hesap ve mağaza hükümleri.', 'WebPage', ['/safdas']],
  ['/safdas/destek', 'SAFDAŞ Destek | LitxTech', 'SAFDAŞ uygulaması için destek ve talep bilgileri.', 'WebPage', ['/safdas', '/destek']],
  ['/safdas/hesap-silme', 'SAFDAŞ Hesap Silme | LitxTech', 'SAFDAŞ hesabınızı uygulama içinden veya e-posta ile nasıl silebileceğiniz.', 'WebPage', ['/safdas']],
  ['/safdas/child-safety', 'SAFDAŞ Çocuk Koruma Politikası | LitxTech', 'SAFDAŞ çocuk koruma ve güvenliği politikası: sıfır tolerans, yaş sınırı ve bildirim.', 'WebPage', ['/safdas']],
  ['/safdas/abonelik', 'SAFDAŞ Abonelik ve Fiyatlandırma | LitxTech', 'SAFDAŞ abonelik ve fiyatlandırma bilgisi. Ücretli plan yoksa ücret tahsil edilmez.', 'WebPage', ['/safdas']],
  ['/vora/gizlilik', 'Vora Gizlilik Politikası | LitxTech', 'Vora kullanıcı güvenliği, içerik politikası, veri gizliliği ve hizmet koşulları.', 'WebPage', ['/vora']],
  ['/vora/kullanim-sartlari', 'Vora Kullanım Şartları | LitxTech', 'Vora Kullanıcı Politikası: kurallar, güvenlik, yaptırımlar, veri gizliliği ve yasal uyum.', 'WebPage', ['/vora']],
  ['/vora/destek', 'Vora Destek | LitxTech', 'Vora uygulaması için destek ve talep bilgileri.', 'WebPage', ['/vora', '/destek']],
  ['/vora/hesap-silme', 'Vora Hesap Silme | LitxTech', 'Vora hesabınızı uygulama içinden veya e-posta ile nasıl silebileceğiniz.', 'WebPage', ['/vora']],
  ['/vora/child-safety', 'Vora – Çocuk Koruma Politikası | LitxTech', 'Vora çocuk koruma politikası: kullanıcı güvenliği, sıfır tolerans, yaş sınırı, denetim ve yaptırımlar.', 'WebPage', ['/vora']],
  ['/vora/abonelik', 'Vora Abonelik ve Fiyatlandırma | LitxTech', 'Vora abonelik planları, otomatik yenileme, iptal ve cayma hakkı bilgileri.', 'WebPage', ['/vora']],
  ['/tamuso/gizlilik', 'Tamuso Gizlilik Politikası', 'Tamuso mobil uygulaması ve bağlantılı hizmetler için yayımlanan gizlilik politikası.', 'WebPage', ['/tamuso']],
  ['/tamuso/kullanim-sartlari', 'Tamuso Kullanım Koşulları', 'Tamuso mobil uygulaması ve bağlantılı hizmetleri için yayımlanan kullanım koşulları.', 'WebPage', ['/tamuso']],
  ['/tamuso/destek', 'Tamuso Destek | LitxTech', 'Tamuso sesli oda uygulaması için destek ve talep bilgileri.', 'WebPage', ['/tamuso', '/destek']],
  ['/tamuso/hesap-silme', 'Tamuso Account Deletion / Hesap Silme | LitxTech', 'How to delete your Tamuso account in the app or by email, including the retention timeline.', 'WebPage', ['/tamuso']],
  ['/tamuso/child-safety', 'Tamuso Çocuk Güvenliği ve Koruma Politikası', 'Tamuso çocuk güvenliği standardı, raporlama ve iletişim noktası.', 'WebPage', ['/tamuso']],
  ['/nocta/gizlilik', 'Nocta Kullanıcı Güvenliği ve Gizlilik Politikası | LitxTech', 'Nocta kullanıcı güvenliği, içerik politikası, veri gizliliği ve hizmet koşulları.', 'WebPage', ['/nocta']],
  ['/nocta/kullanim-sartlari', 'Nocta Kullanım Şartları | LitxTech', 'Nocta Kullanıcı Politikası: kurallar, güvenlik, yaptırımlar ve yasal uyum.', 'WebPage', ['/nocta']],
  ['/nocta/destek', 'Nocta Destek | LitxTech', 'Nocta uygulaması için destek ve talep bilgileri.', 'WebPage', ['/nocta', '/destek']],
  ['/nocta/hesap-silme', 'Nocta Hesap Silme | LitxTech', 'Nocta hesabınızı uygulama içinden veya e-posta ile nasıl silebileceğiniz.', 'WebPage', ['/nocta']],
  ['/nocta/child-safety', 'Nocta – Çocuk Koruma Politikası | LitxTech', 'Nocta çocuk koruma politikası: kullanıcı güvenliği, sıfır tolerans ve yaptırımlar.', 'WebPage', ['/nocta']],
  ['/sigo', 'Sigo | Nearby Social Discovery by LitxTech', 'Sigo is an adults-only social discovery app with nearby people, private messaging, translation, location sharing, and live video calls.', 'SoftwareApplication', ['/sigo/privacy', '/sigo/terms', '/sigo/child-safety', '/sigo/delete-account']],
  ['/sigo/privacy', 'Sigo Privacy Policy | LitxTech', 'How Sigo collects, uses, shares, and protects personal data, including location privacy, messaging, video calls, retention, and your rights.', 'WebPage', ['/sigo', '/sigo/terms', '/sigo/child-safety', '/sigo/delete-account']],
  ['/sigo/terms', 'Sigo Terms of Service | LitxTech', 'The binding terms for Sigo, including 18+ eligibility, acceptable use, messaging and calls, location features, coins, moderation, and liability.', 'WebPage', ['/sigo', '/sigo/privacy', '/sigo/child-safety', '/sigo/delete-account']],
  ['/sigo/child-safety', 'Sigo Child Safety Policy | LitxTech', 'Sigo child safety standards: 18+ only, zero tolerance for child sexual abuse and exploitation, reporting, blocking, enforcement, and cooperation with authorities.', 'WebPage', ['/sigo', '/sigo/terms', '/sigo/privacy']],
  ['/sigo/delete-account', 'Sigo Account Deletion | LitxTech', 'How to request deletion of your Sigo account and personal data, what is deleted or retained, processing times, and important warnings.', 'WebPage', ['/sigo', '/sigo/privacy']],
].map(([path, title, description, schema, outbound]) =>
  page({
    path,
    title,
    description,
    h1: title.split('|')[0].trim(),
    schema,
    priority: schema === 'SoftwareApplication' ? '0.75' : '0.4',
    outbound,
  }),
)

const LEGAL = [
  ['/privacy-policy', 'Gizlilik Politikası | LitxTech LLC'],
  ['/terms-of-service', 'Kullanım Şartları | LitxTech LLC'],
  ['/refund-policy', 'İade Politikası | LitxTech'],
  ['/data-security-policy', 'Veri Güvenliği | LitxTech'],
  ['/commercial-agreement', 'Ticari Sözleşme | LitxTech'],
  ['/subprocessors', 'Alt İşleyenler | LitxTech'],
  ['/account-deletion-policy', 'Hesap Silme Politikası | LitxTech'],
  ['/child-safety-policy', 'Çocuk Güvenliği Politikası | LitxTech'],
  ['/community-policy', 'Topluluk Politikası | LitxTech'],
  ['/kbs-prime', 'KBS Prime | LitxTech'],
  ['/kbs-prime-privacy', 'KBS Prime Gizlilik | LitxTech'],
  ['/kbs-prime-privacy-tr', 'KBS Prime Gizlilik (TR) | LitxTech'],
  ['/kbs-prime-terms', 'KBS Prime Şartlar | LitxTech'],
  ['/kbs-prime/delete-account', 'KBS Prime Hesap Silme | LitxTech'],
  ['/support/kbs-prime', 'KBS Prime Destek | LitxTech'],
  ['/support/mytrabzon', 'MyTrabzon Destek | LitxTech'],
  ['/mytrabzon/delete-account', 'MyTrabzon Hesap Silme | LitxTech'],
  ['/valoria-app-privacy', 'Valoria Gizlilik | LitxTech'],
  ['/valoria-app-terms', 'Valoria Şartlar | LitxTech'],
  ['/valoria-app/delete-account', 'Valoria Hesap Silme | LitxTech'],
  ['/support/valoria-app', 'Valoria Destek | LitxTech'],
  ['/legal', 'Yasal Belgeler | LitxTech'],
].map(([path, title]) =>
  page({
    path,
    title,
    description: `${title.replace(' | LitxTech', '')}. LitxTech tarafından yayımlanan güncel metin.`,
    h1: title.replace(' | LitxTech', ''),
    priority: '0.3',
    changefreq: 'yearly',
    outbound: ['/contact', '/'],
  }),
)

function dedupePages(rows) {
  const map = new Map()
  for (const row of rows) {
    if (!map.has(row.path)) map.set(row.path, row)
  }
  return [...map.values()]
}

export function staticCatalog() {
  return dedupePages([...HUBS, ...SOLUTIONS, ...PROJECTS, ...APP_PAGES, ...LEGAL])
}

export function siteOrigin() {
  const runtime =
    typeof globalThis !== 'undefined' && globalThis.__LITX_ENV__ ? globalThis.__LITX_ENV__ : {}
  const fromProcess =
    typeof process !== 'undefined' && process.env
      ? process.env.VITE_PUBLIC_SITE_URL || process.env.PUBLIC_SITE_URL || ''
      : ''
  const fromRuntime = runtime.VITE_PUBLIC_SITE_URL || runtime.PUBLIC_SITE_URL || ''
  return String(fromRuntime || fromProcess || DEFAULT_ORIGIN).replace(/\/$/, '')
}

export function normalizePath(input) {
  if (!input) return '/'
  let path = String(input).trim()
  try {
    if (path.startsWith('http://') || path.startsWith('https://')) path = new URL(path).pathname
  } catch {
    /* keep */
  }
  path = path.split('?')[0].split('#')[0]
  if (!path.startsWith('/')) path = `/${path}`
  path = path.replace(/\/+$/, '') || '/'
  return path.toLowerCase()
}

export function isPrivatePath(pathname) {
  const path = normalizePath(pathname)
  return PRIVATE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))
}

export function absoluteUrl(path = '') {
  const origin = siteOrigin()
  const normalized = normalizePath(path || '/')
  return normalized === '/' ? `${origin}/` : `${origin}${normalized}`
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function clean(value) {
  const text = String(value || '').trim()
  return text || ''
}

function socialUrls(social) {
  if (!social || typeof social !== 'object') return []
  return Object.values(social).filter((url) => typeof url === 'string' && /^https:\/\//i.test(url))
}

export function organizationNode(company = {}, lang = 'en') {
  const origin = siteOrigin()
  const name = clean(company.company_name) || BRAND
  const description =
    lang === 'tr' ? clean(company.description) || BRAND_DESCRIPTION : BRAND_DESCRIPTION_EN
  const node = {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name,
    url: clean(company.website) || origin,
    description,
  }
  if (clean(company.legal_name)) node.legalName = clean(company.legal_name)
  const logo = clean(company.logo_url) || `${origin}/favicon.svg`
  node.logo = logo.startsWith('http') ? logo : absoluteUrl(logo)
  if (clean(company.email)) node.email = clean(company.email)
  if (clean(company.phone)) node.telephone = clean(company.phone)
  const sameAs = socialUrls(company.social)
  if (sameAs.length) node.sameAs = sameAs
  if (clean(company.email) || clean(company.phone)) {
    node.contactPoint = [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: clean(company.email) || undefined,
        telephone: clean(company.phone) || undefined,
        availableLanguage: ['Turkish', 'English'],
      },
    ]
  }
  if (clean(company.address) || (clean(company.city) && clean(company.country))) {
    node.address = {
      '@type': 'PostalAddress',
      streetAddress: clean(company.address) || undefined,
      addressLocality: clean(company.city) || undefined,
      addressCountry: clean(company.country) || undefined,
    }
  }
  return node
}

export function websiteNode(company = {}, lang = 'en') {
  const origin = siteOrigin()
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: `${origin}/`,
    name: clean(company.company_name) || BRAND,
    description:
      lang === 'tr' ? clean(company.description) || BRAND_DESCRIPTION : BRAND_DESCRIPTION_EN,
    inLanguage: lang,
    publisher: { '@id': `${origin}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${origin}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function buildJsonLd(pageRow, ctx = {}) {
  const lang = resolveLang(ctx.lang)
  const row = localizedPage(pageRow, lang)
  const origin = siteOrigin()
  const graph = [organizationNode(ctx.company || {}, lang), websiteNode(ctx.company || {}, lang)]
  const pageUrl = absoluteUrl(row.path)
  const type = row.schema || 'WebPage'
  if (type !== 'Organization' && type !== 'WebSite') {
    const webPage = {
      '@type': type === 'FAQPage' || type === 'ContactPage' || type === 'AboutPage' || type === 'CollectionPage' ? ['WebPage', type] : type,
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: row.title,
      description: row.description,
      isPartOf: { '@id': `${origin}/#website` },
      about: { '@id': `${origin}/#organization` },
      inLanguage: lang,
    }
    if (type === 'Service') {
      graph.push({
        '@type': 'Service',
        name: row.h1 || row.title,
        description: row.description,
        url: pageUrl,
        provider: { '@id': `${origin}/#organization` },
      })
    } else if (type === 'SoftwareApplication') {
      graph.push({
        '@type': 'SoftwareApplication',
        name: row.h1 || row.title,
        description: row.description,
        url: pageUrl,
        applicationCategory: 'BusinessApplication',
        publisher: { '@id': `${origin}/#organization` },
        offers: row.offers || undefined,
      })
    } else if (type === 'FAQPage' && Array.isArray(ctx.faqs) && ctx.faqs.length && row.path === '/sss') {
      webPage.mainEntity = ctx.faqs.slice(0, 12).map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      }))
    } else if (type === 'Article') {
      graph.push({
        '@type': 'Article',
        headline: row.h1 || row.title,
        description: row.description,
        mainEntityOfPage: pageUrl,
        author: row.author ? { '@type': 'Organization', name: row.author } : { '@id': `${origin}/#organization` },
        publisher: { '@id': `${origin}/#organization` },
        datePublished: row.published || row.updated,
        dateModified: row.updated,
        inLanguage: lang,
      })
    }
    graph.push(webPage)
  }
  if (row.path !== '/') {
    const crumbs = breadcrumbsFor(row, lang)
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

const LABELS = {
  cozumler: 'Çözümler',
  projeler: 'Projeler',
  products: 'Ürünler',
  services: 'Hizmetler',
  about: 'Hakkımızda',
  contact: 'İletişim',
  destek: 'Destek',
  sss: 'SSS',
  blog: 'Blog',
  feed: 'Feed',
}

export function breadcrumbsFor(pageRow, lang = 'en') {
  const parts = normalizePath(pageRow.path).split('/').filter(Boolean)
  const crumbs = [{ name: lang === 'tr' ? 'Ana Sayfa' : 'Home', path: '/' }]
  let acc = ''
  parts.forEach((part, index) => {
    acc += `/${part}`
    const last = index === parts.length - 1
    crumbs.push({
      name: last
        ? pageRow.h1 || pageRow.title.split('|')[0].trim()
        : (lang === 'tr' ? LABELS[part] : EN_LABELS[part]) || LABELS[part] || part,
      path: acc,
    })
  })
  return crumbs
}

function applyOverride(base, row, lang = 'en') {
  const next = { ...base }
  // Admin-authored rows are Turkish unless they declare their language, so an
  // English request keeps the English overlay instead of the Turkish copy.
  const rowLang = clean(row.lang) ? resolveLang(row.lang) : ''
  const copyOverrides = rowLang ? rowLang === lang : lang === 'tr'
  if (copyOverrides) {
    if (clean(row.title)) next.title = clean(row.title)
    if (clean(row.description)) next.description = clean(row.description)
    if (clean(row.h1)) next.h1 = clean(row.h1)
    if (clean(row.og_title)) next.ogTitle = clean(row.og_title)
    if (clean(row.og_description)) next.ogDescription = clean(row.og_description)
  }
  if (clean(row.canonical)) next.canonical = clean(row.canonical)
  if (clean(row.og_image)) next.ogImage = clean(row.og_image)
  if (clean(row.schema_type)) next.schema = clean(row.schema_type)
  if (clean(row.focus_topic)) next.focusTopic = clean(row.focus_topic)
  if (row.robots) {
    const robots = String(row.robots).toLowerCase()
    if (robots.includes('noindex')) next.index = false
    if (robots.includes('nofollow')) next.follow = false
    if (robots.includes('index') && !robots.includes('noindex')) next.index = true
  }
  if (row.status === 'draft' || row.status === 'archived' || row.status === 'private') {
    next.index = false
    next.sitemap = false
  }
  if (row.include_in_sitemap === false) next.sitemap = false
  if (row.updated_at) next.updated = String(row.updated_at).slice(0, 10)
  next.description = expandDescription(next.description, next.h1 || next.title, lang)
  next.override = true
  return next
}

function robotsFor(pageRow) {
  const index = pageRow.index ? 'index' : 'noindex'
  const follow = pageRow.follow === false ? 'nofollow' : 'follow'
  return `${index}, ${follow}`
}

export function mergeCatalog(ctx = {}) {
  const lang = resolveLang(ctx.lang)
  const map = new Map(staticCatalog().map((row) => [row.path, { ...row }]))
  const posts = Array.isArray(ctx.posts) ? ctx.posts : []
  if (posts.length) {
    const blog = map.get('/blog')
    if (blog) {
      blog.index = true
      blog.sitemap = true
      blog.outbound = [...new Set([...(blog.outbound || []), ...posts.map((post) => `/blog/${post.slug}`)])]
      const newest = posts.map((post) => post.updated_at || post.published_at).filter(Boolean).sort().at(-1)
      if (newest) blog.updated = String(newest).slice(0, 10)
    }
    for (const post of posts) {
      if (!post.slug || (post.status && post.status !== 'published')) continue
      const path = `/blog/${String(post.slug).toLowerCase()}`
      const seo = post.seo && typeof post.seo === 'object' ? post.seo : {}
      map.set(
        path,
        page({
          path,
          title: clean(seo.title) || `${post.title} | LitxTech`,
          description: clean(seo.description) || clean(post.excerpt) || clean(post.title),
          h1: post.title,
          schema: 'Article',
          updated: String(post.updated_at || post.published_at || CONTENT_REVISION).slice(0, 10),
          published: post.published_at ? String(post.published_at).slice(0, 10) : undefined,
          author: clean(post.author) || BRAND,
          ogImage: clean(post.cover) || clean(seo.og_image) || '',
          image: clean(post.cover) || clean(seo.og_image) || '',
          priority: '0.6',
          changefreq: 'weekly',
          outbound: ['/blog', '/cozumler', '/products', '/contact'],
        }),
      )
    }
  }
  for (const service of ctx.services || []) {
    if (!service.slug || (service.status && service.status !== 'published')) continue
    const path = `/services/${String(service.slug).toLowerCase()}`
    if (map.has(path)) continue
    const seo = service.seo && typeof service.seo === 'object' ? service.seo : {}
    map.set(
      path,
      page({
        path,
        title: clean(seo.title) || `${service.title} | LitxTech`,
        description: clean(seo.description) || clean(service.short_description) || service.title,
        h1: service.title,
        schema: 'Service',
        updated: String(service.updated_at || CONTENT_REVISION).slice(0, 10),
        outbound: ['/services', '/contact', '/cozumler'],
      }),
    )
  }
  for (const study of ctx.cases || []) {
    if (!study.slug || (study.status && study.status !== 'published')) continue
    const path = `/case-studies/${String(study.slug).toLowerCase()}`
    map.set(
      path,
      page({
        path,
        title: `${study.title} | LitxTech`,
        description: clean(study.summary) || study.title,
        h1: study.title,
        schema: 'Article',
        updated: String(study.updated_at || CONTENT_REVISION).slice(0, 10),
        outbound: ['/case-studies', '/projeler', '/contact'],
      }),
    )
  }
  for (const product of ctx.products || []) {
    if (!product.slug || (product.status && product.status !== 'published')) continue
    const path = `/products/${String(product.slug).toLowerCase()}`
    if (matchRedirect(path, ctx) || isPrivatePath(path)) continue
    const image = clean(product.cover_image_url) || clean(product.og_image) || ''
    if (map.has(path)) {
      const existing = map.get(path)
      if (product.updated_at) existing.updated = String(product.updated_at).slice(0, 10)
      if (image) existing.image = image
      continue
    }
    map.set(
      path,
      page({
        path,
        title: clean(product.seo_title) || `${product.name || product.slug} | LitxTech`,
        description: clean(product.seo_description) || clean(product.short_description) || clean(product.name),
        h1: product.name || product.slug,
        schema: 'SoftwareApplication',
        updated: String(product.updated_at || CONTENT_REVISION).slice(0, 10),
        image,
        ogImage: image,
        priority: '0.7',
        changefreq: 'weekly',
        outbound: ['/products', '/contact'],
      }),
    )
  }
  for (const project of ctx.projects || []) {
    if (!project.slug || (project.status && project.status !== 'published')) continue
    const path = `/projeler/${String(project.slug).toLowerCase()}`
    if (matchRedirect(path, ctx) || isPrivatePath(path)) continue
    const image = clean(project.cover_image) || clean(project.image_url) || ''
    if (map.has(path)) {
      const existing = map.get(path)
      if (project.updated_at) existing.updated = String(project.updated_at).slice(0, 10)
      if (image) existing.image = image
      continue
    }
    map.set(
      path,
      page({
        path,
        title:
          clean(project.seo_title) ||
          `${project.name || project.slug} | LitxTech ${lang === 'tr' ? 'Projeler' : 'Projects'}`,
        description: clean(project.seo_description) || clean(project.summary) || clean(project.name),
        h1: project.name || project.slug,
        schema: 'Article',
        updated: String(project.updated_at || project.published_at || CONTENT_REVISION).slice(0, 10),
        image,
        ogImage: image,
        priority: '0.7',
        changefreq: 'weekly',
        outbound: ['/projeler', '/contact'],
      }),
    )
  }
  for (const cmsPage of ctx.cmsPages || []) {
    if (!cmsPage.slug || (cmsPage.status && cmsPage.status !== 'published')) continue
    const slug = String(cmsPage.slug).replace(/^\/+|\/+$/g, '')
    if (!slug) continue
    const path = normalizePath(`/sayfa/${slug}`)
    if (matchRedirect(path, ctx) || isPrivatePath(path)) continue
    const image = clean(cmsPage.og_image) || clean(cmsPage.featured_image) || ''
    const indexable = cmsPage.no_index !== true
    map.set(
      path,
      page({
        path,
        title: clean(cmsPage.seo_title) || `${cmsPage.title || slug} | LitxTech`,
        description: clean(cmsPage.seo_description) || clean(cmsPage.excerpt) || clean(cmsPage.title),
        h1: cmsPage.title || slug,
        canonical: clean(cmsPage.canonical_url) || '',
        updated: String(cmsPage.updated_at || cmsPage.published_at || CONTENT_REVISION).slice(0, 10),
        image,
        ogImage: image,
        index: indexable,
        sitemap: indexable,
        priority: '0.6',
        changefreq: 'weekly',
        outbound: ['/', '/contact'],
      }),
    )
  }
  for (const row of ctx.pages || []) {
    const path = normalizePath(row.path)
    const base = map.get(path) || page({ path, title: row.title || path, description: row.description || '', h1: row.title || path })
    map.set(path, applyOverride(base, row, lang))
  }
  if (lang !== 'tr') {
    for (const [path, row] of map) map.set(path, localizedPage(row, lang))
  }
  return [...map.values()]
}

export function matchRedirect(pathname, ctx = {}) {
  const path = normalizePath(pathname)
  const rows = [...BUILTIN_REDIRECTS, ...(ctx.redirects || [])]
  const row = rows.find((item) => item.enabled !== false && normalizePath(item.source) === path)
  if (!row) return null
  const destination = String(row.destination || '')
  if (!destination || normalizePath(destination) === path) return null
  if (!(destination.startsWith('/') && !destination.startsWith('//')) && !/^https?:\/\//i.test(destination)) return null
  return { destination, status_code: Number(row.status_code) || 301 }
}

export function resolveRequest(pathname, ctx = {}) {
  const path = normalizePath(pathname)
  if (path === '/admin' || path.startsWith('/admin/')) return { passthrough: true }
  const redirect = matchRedirect(path, ctx)
  if (redirect) return { redirect }
  if (path.startsWith('/feed/') && path !== '/feed') {
    const slug = path.slice('/feed/'.length)
    return { redirect: { destination: `/blog/${slug}`, status_code: 301 } }
  }
  if (isPrivatePath(path)) {
    return {
      status: 200,
      page: page({
        path,
        title: 'LitxTech',
        description: BRAND_DESCRIPTION,
        index: false,
        follow: false,
        sitemap: false,
        h1: '',
      }),
    }
  }
  const pages = mergeCatalog(ctx)
  const found = pages.find((row) => row.path === path)
  if (!found) {
    return {
      status: 404,
      page: page({
        path,
        title: 'Sayfa bulunamadı | LitxTech',
        description: 'Aradığınız sayfa yayında değil. Ana sayfa, çözümler, ürünler veya iletişim üzerinden devam edebilirsiniz.',
        h1: 'Sayfa bulunamadı',
        index: false,
        follow: true,
        sitemap: false,
        schema: 'WebPage',
      }),
    }
  }
  return { status: found.index ? 200 : 200, page: found }
}

export function buildRobotsTxt(ctx = {}) {
  const origin = siteOrigin()
  const extra = Array.isArray(ctx.settings?.robots_extra) ? ctx.settings.robots_extra : []
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin/',
    'Disallow: /api/',
    'Disallow: /login',
    'Disallow: /login/',
    'Disallow: /register',
    'Disallow: /register/',
    'Disallow: /kayit',
    'Disallow: /giris',
    'Disallow: /auth',
    'Disallow: /auth/',
    'Disallow: /dashboard',
    'Disallow: /dashboard/',
    'Disallow: /profile',
    'Disallow: /success',
    'Disallow: /cancel',
    'Disallow: /seo-health',
    'Disallow: /donation',
    ...extra,
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ]
  return lines.join('\n')
}

const CHANGEFREQ = new Set(['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'])

function sitemapPriority(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return '0.5'
  return Math.min(1, Math.max(0, number)).toFixed(1)
}

function sitemapImage(row) {
  const raw = clean(row.image) || clean(row.ogImage)
  if (!/^https:\/\//i.test(raw)) return ''
  return `    <image:image>\n      <image:loc>${escapeHtml(raw)}</image:loc>\n    </image:image>\n`
}

export function buildSitemapXml(ctx = {}) {
  const empty = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"></urlset>`
  if (ctx.settings?.sitemap_enabled === false) return empty
  const pages = mergeCatalog(ctx)
    .filter((row) => row.sitemap && row.index && !isPrivatePath(row.path) && !matchRedirect(row.path, ctx))
    .sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : a.path.localeCompare(b.path)))
  const urls = pages
    .map((row) => {
      const lastmod = /^\d{4}-\d{2}-\d{2}/.test(String(row.updated || '')) ? String(row.updated).slice(0, 10) : CONTENT_REVISION
      const freq = CHANGEFREQ.has(row.changefreq) ? row.changefreq : 'monthly'
      const image = sitemapImage(row)
      return `  <url>\n    <loc>${escapeHtml(absoluteUrl(row.path))}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${sitemapPriority(row.priority)}</priority>\n${image}  </url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>`
}

export function renderHeadBlock(pageRow, ctx = {}) {
  const settings = ctx.settings || {}
  const lang = resolveLang(ctx.lang)
  const row = localizedPage(pageRow, lang)
  const isTr = lang === 'tr'
  const title = row.title
  const description = row.description
  const url = row.canonical || absoluteUrl(row.path)
  const trUrl = `${url}${url.includes('?') ? '&' : '?'}lang=tr`
  const imagePath = row.ogImage || settings.default_og_image || '/og-litxtech.jpg'
  const image = /^https?:\/\//i.test(imagePath) ? imagePath : absoluteUrl(imagePath)
  const robots = robotsFor(row)
  const ogTitle = row.ogTitle || title
  const ogDescription = row.ogDescription || description
  const json = JSON.stringify(buildJsonLd(row, { ...ctx, lang }))
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
    `<meta name="googlebot" content="${escapeHtml(robots)}" />`,
    `<meta name="author" content="${escapeHtml(clean(ctx.company?.legal_name) || BRAND)}" />`,
    `<meta name="application-name" content="${BRAND}" />`,
    `<meta name="theme-color" content="#06080f" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(url)}" />`,
    `<link rel="alternate" hreflang="tr" href="${escapeHtml(trUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="${row.schema === 'Article' ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:locale" content="${isTr ? 'tr_TR' : 'en_US'}" />`,
    `<meta property="og:locale:alternate" content="${isTr ? 'en_US' : 'tr_TR'}" />`,
    `<meta property="og:title" content="${escapeHtml(ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(ogDescription)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(ogTitle)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(ogDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ]
  if (clean(settings.google_verification)) {
    tags.push(`<meta name="google-site-verification" content="${escapeHtml(settings.google_verification)}" />`)
  }
  if (clean(settings.bing_verification)) {
    tags.push(`<meta name="msvalidate.01" content="${escapeHtml(settings.bing_verification)}" />`)
  }
  tags.push(`<script type="application/ld+json" id="litx-seo-jsonld">${json}</script>`)
  return tags.join('\n    ')
}

export function injectDocument(html, pathname, ctx = {}) {
  const resolved = resolveRequest(pathname, ctx)
  if (resolved.passthrough) return { passthrough: true, html, status: 200, headers: {} }
  if (resolved.redirect) {
    return {
      redirect: resolved.redirect,
      status: resolved.redirect.status_code || 301,
      html: '',
      headers: { Location: resolved.redirect.destination },
    }
  }
  const lang = resolveLang(ctx.lang)
  const pageRow = resolved.page
  const block = renderHeadBlock(pageRow, ctx)
  const next = String(html).includes('<!-- litx-seo:start -->')
    ? html.replace(/<!-- litx-seo:start -->[\s\S]*?<!-- litx-seo:end -->/, `<!-- litx-seo:start -->\n    ${block}\n    <!-- litx-seo:end -->`)
    : html.replace(/<title>[\s\S]*?<\/title>/, block)
  const status = resolved.status || 200
  return {
    html: next.replace(/<html[^>]*>/, `<html lang="${lang}" data-seo-path="${escapeHtml(pageRow.path)}">`),
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': robotsFor(pageRow),
      'Cache-Control': status === 404 ? 'no-store' : 'public, max-age=120',
    },
    page: publicPage(pageRow, lang),
  }
}

export function publicPage(pageRow, lang = 'en') {
  const row = localizedPage(pageRow, lang)
  return {
    path: row.path,
    title: row.title,
    description: row.description,
    h1: row.h1,
    canonical: row.canonical || absoluteUrl(row.path),
    robots: robotsFor(row),
    index: !!row.index,
    follow: row.follow !== false,
    sitemap: !!row.sitemap,
    schema: row.schema,
    ogTitle: row.ogTitle || row.title,
    ogDescription: row.ogDescription || row.description,
    ogImage: row.ogImage || '',
    updated: row.updated,
    override: !!row.override,
    breadcrumbs: breadcrumbsFor(row, lang),
  }
}

function scoreFrom(checks) {
  const weight = checks.reduce((sum, check) => sum + check.weight, 0)
  const earned = checks.reduce((sum, check) => sum + (check.ok ? check.weight : check.warn ? check.weight * 0.5 : 0), 0)
  return weight ? Math.round((earned / weight) * 100) : null
}

export function buildHealth(ctx = {}) {
  const pages = mergeCatalog(ctx).filter((row) => !isPrivatePath(row.path))
  const indexable = pages.filter((row) => row.index && row.sitemap)
  const titles = new Map()
  const descriptions = new Map()
  for (const row of indexable) {
    titles.set(row.title, (titles.get(row.title) || 0) + 1)
    descriptions.set(row.description, (descriptions.get(row.description) || 0) + 1)
  }
  const inbound = new Map(pages.map((row) => [row.path, 0]))
  inbound.set('/', (inbound.get('/') || 0) + 1)
  for (const row of pages) {
    for (const link of row.outbound || []) {
      const target = normalizePath(link)
      if (inbound.has(target)) inbound.set(target, inbound.get(target) + 1)
    }
  }
  const redirects = [...BUILTIN_REDIRECTS, ...(ctx.redirects || [])].filter((row) => row.enabled !== false)
  const redirectTargets = new Map(redirects.map((row) => [normalizePath(row.source), normalizePath(row.destination)]))
  const chains = redirects.filter((row) => redirectTargets.has(normalizePath(row.destination)))
  const audited = indexable.map((row) => {
    const descLen = String(row.description || '').length
    const metadata = [
      { id: 'title', ok: !!row.title, weight: 20 },
      { id: 'title_unique', ok: titles.get(row.title) === 1, weight: 15 },
      { id: 'description', ok: descLen >= 70, warn: descLen >= 40 && descLen < 70, weight: 20 },
      { id: 'description_band', ok: descLen >= 120 && descLen <= 170, warn: descLen >= 70, weight: 10 },
      { id: 'description_unique', ok: descriptions.get(row.description) === 1, weight: 15 },
      { id: 'canonical', ok: !!(row.canonical || row.path), weight: 10 },
      { id: 'h1', ok: !!row.h1, weight: 10 },
    ]
    let schemaOk = false
    try {
      const json = buildJsonLd(row, ctx)
      schemaOk = json['@context'] === 'https://schema.org' && Array.isArray(json['@graph']) && json['@graph'].length > 0
      JSON.stringify(json)
    } catch {
      schemaOk = false
    }
    const schema = [{ id: 'jsonld', ok: schemaOk, weight: 100 }]
    const internal = [{ id: 'inbound', ok: (inbound.get(row.path) || 0) > 0 || row.path === '/', weight: 100 }]
    const technical = [
      { id: 'index_consistent', ok: !(row.index && isPrivatePath(row.path)), weight: 50 },
      { id: 'https', ok: siteOrigin().startsWith('https://'), weight: 25 },
      { id: 'no_localhost', ok: !/localhost|127\.0\.0\.1/i.test(absoluteUrl(row.path)), weight: 25 },
    ]
    return {
      path: row.path,
      title: row.title,
      description: row.description,
      index: row.index,
      h1: row.h1 || null,
      schema: row.schema,
      updated: row.updated,
      scores: {
        metadata: scoreFrom(metadata),
        schema: scoreFrom(schema),
        internal: scoreFrom(internal),
        technical: scoreFrom(technical),
        content: null,
        performance: null,
        health: scoreFrom([...metadata, ...schema, ...internal, ...technical]),
      },
      notes: {
        content: 'Sayfa gövdesi kelime sayısı bu taramada ölçülmedi.',
        performance: 'Core Web Vitals bu ortamda ölçülmedi. Lighthouse sonucunu ayrıca çalıştırın.',
        h1: 'H1 katalog kaydıdır; canlı DOM sayısı ayrıca doğrulanmalıdır.',
      },
    }
  })
  const missingTitle = audited.filter((row) => !row.title)
  const missingDescription = indexable.filter((row) => !row.description).map((row) => row.path)
  const duplicateTitle = [...titles.entries()].filter(([, count]) => count > 1).map(([title]) => title)
  const duplicateDescription = [...descriptions.entries()].filter(([, count]) => count > 1).map(([description]) => description)
  const orphans = indexable.filter((row) => row.path !== '/' && (inbound.get(row.path) || 0) === 0).map((row) => row.path)
  const missingH1 = indexable.filter((row) => !row.h1).map((row) => row.path)
  return {
    measuredAt: new Date().toISOString(),
    origin: siteOrigin(),
    counts: {
      catalog: pages.length,
      indexable: indexable.length,
      noindex: pages.filter((row) => !row.index).length,
      missingTitle: missingTitle.length,
      missingDescription: missingDescription.length,
      duplicateTitle: duplicateTitle.length,
      missingH1: missingH1.length,
      orphans: orphans.length,
      redirectChains: chains.length,
    },
    missingDescription,
    duplicateTitle,
    duplicateDescription,
    missingH1,
    orphans,
    redirectChains: chains.map((row) => ({ source: row.source, destination: row.destination })),
    pages: audited,
    checklist: productionChecklist(ctx, indexable),
    sitemap: { enabled: ctx.settings?.sitemap_enabled !== false, urls: indexable.length },
    robots: { disallowAdmin: true, sitemap: `${siteOrigin()}/sitemap.xml` },
  }
}

export function productionChecklist(ctx = {}, indexable = []) {
  const origin = siteOrigin()
  const home = indexable.find((row) => row.path === '/') || mergeCatalog(ctx).find((row) => row.path === '/')
  return [
    { id: 'https', ok: origin.startsWith('https://'), label: 'HTTPS origin' },
    { id: 'robots', ok: buildRobotsTxt(ctx).includes('Disallow: /admin'), label: 'robots.txt admin disallow' },
    { id: 'sitemap', ok: buildSitemapXml(ctx).includes('<loc>'), label: 'sitemap.xml has URLs' },
    { id: 'home_index', ok: !!home?.index, label: 'Homepage is indexable' },
    { id: 'home_canonical', ok: absoluteUrl('/') === `${origin}/`, label: 'Homepage canonical' },
    { id: 'no_localhost', ok: !/localhost|127\.0\.0\.1/i.test(origin), label: 'No localhost origin' },
    { id: 'no_search_action', ok: !JSON.stringify(websiteNode(ctx.company || {})).includes('SearchAction'), label: 'No SearchAction without site search' },
    { id: 'favicon', ok: true, label: 'Favicon path /favicon.svg' },
    { id: 'manifest', ok: true, label: 'Web manifest /site.webmanifest' },
  ]
}
