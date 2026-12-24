export const SITE = 'https://takosware.com';

export const services = [
  {
    title: '.NET backend ve API geliştirme',
    text: 'ASP.NET Core ve C# ile REST API, çok kiracılı (multi-tenant) SaaS altyapısı, SQL Server ve PostgreSQL veri modeli, JWT ile yetkilendirme, arka plan işleri. Örnekler: Kamyoon, Makasio, Roomora.',
  },
  {
    title: 'Mobil uygulama geliştirme',
    text: 'React Native ve Expo ile tek koddan iPhone ve Android uygulaması; API, mağaza yayını ve sonraki sürümler dahil. Örnek: App Store ve Google Play’de yayında olan Roomora.',
  },
  {
    title: 'İşletmeler için web ve randevu sistemleri',
    text: 'Next.js web paneli, müşteri kaydı, randevu, takvim ve kasa takibi gibi günlük işleri tek yerde toplayan sistemler. Örnek: berber ve kuaförler için Makasio.',
  },
  {
    title: 'Yapay zekâ ile otomasyon',
    text: 'Python, FastAPI ve büyük dil modelleriyle içerik üretimi, doğrulama ve yayın gibi tekrar eden işleri otomatikleştiren sistemler. Örnek: BuiltWhys video fabrikası.',
  },
];

export const answers = [
  {
    question: 'Tarık Çetintürk kimdir?',
    answer: 'Tarık Çetintürk, Edremit, Balıkesir’de yaşayan .NET backend ve mobil uygulama geliştiricisi, Takosware’in kurucusudur. 2024–2026 arasında lojistik platformu Kamyoon’un backend’inde çalıştı; Makasio, Roomora ve Repair Town gibi kendi ürünlerini geliştiriyor.',
  },
  {
    question: 'Takosware nedir?',
    answer: 'Takosware, Tarık Çetintürk’ün web, mobil uygulama, oyun ve otomasyon ürünlerini geliştirdiği bağımsız yazılım markasıdır.',
  },
  {
    question: 'Hangi seviyede ve hangi teknolojilerle çalışıyor?',
    answer: 'Orta seviye (middle) backend geliştirici. Ana teknolojileri C#, .NET, ASP.NET Core, SQL Server ve Docker; mobilde React Native ve Expo, web’de Next.js, oyunda Unity kullanıyor.',
  },
  {
    question: 'Proje veya iş teklifi için nasıl ulaşılır?',
    answer: 'destek@takosware.com adresine e-posta göndererek ya da LinkedIn üzerinden ulaşabilirsiniz.',
  },
];

export const en = {
  title: 'Tarık Çetintürk | .NET Backend & Mobile App Developer in Turkey',
  description: 'Mid-level .NET backend and React Native developer in Edremit, Balıkesir, Turkey. Founder of Takosware; builder of Makasio, Roomora and Repair Town.',
};

const person = {
  '@type': 'Person',
  '@id': `${SITE}/#tarik-cetinturk`,
  name: 'Tarık Çetintürk',
  alternateName: 'Tarik Cetinturk',
  jobTitle: 'Backend Developer',
  description: en.description,
  url: `${SITE}/`,
  image: `${SITE}/assets/tarik-cetinturk.jpg`,
  email: 'mailto:destek@takosware.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Edremit', addressRegion: 'Balıkesir', addressCountry: 'TR' },
  sameAs: ['https://www.linkedin.com/in/tarik-cetint%C3%BCrk/', 'https://github.com/taopato'],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Doğu Akdeniz Üniversitesi' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Trakya Üniversitesi' },
  knowsAbout: ['C#', '.NET', 'ASP.NET Core', 'SQL Server', 'PostgreSQL', 'Docker', 'React Native', 'Expo', 'Next.js', 'Unity', 'Backend Development', 'Mobile App Development'],
};

const organization = {
  '@type': 'Organization',
  '@id': `${SITE}/#takosware`,
  name: 'Takosware',
  url: `${SITE}/`,
  logo: `${SITE}/assets/takosware-mark-black.png`,
  email: 'destek@takosware.com',
  founder: { '@id': person['@id'] },
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Takosware',
  url: `${SITE}/`,
  publisher: { '@id': organization['@id'] },
};

export function schemaFor(lang) {
  const url = lang === 'en' ? `${SITE}/en/` : `${SITE}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfilePage', '@id': `${url}#page`, url, inLanguage: lang, isPartOf: { '@id': website['@id'] }, mainEntity: { '@id': person['@id'] } },
      person,
      organization,
      website,
    ],
  };
}
