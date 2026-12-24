import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  FileText,
  Gamepad2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Network,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  X,
} from 'lucide-react';
import { LanguageSwitch } from './LanguageSwitch.jsx';
import { answers, services } from './seo.js';

const profileLinks = {
  linkedin: 'https://www.linkedin.com/in/tarik-cetint%C3%BCrk/',
  github: 'https://github.com/taopato',
  mail: 'mailto:destek@takosware.com',
  cv: '/cv/tarik-cetinturk-cv.pdf?v=4',
};

const roomoraLinks = {
  ios: 'https://apps.apple.com/app/id6800784560',
  android: 'https://play.google.com/store/apps/details?id=com.taopato.roomora',
};

const skillGroups = [
  {
    icon: Code2,
    title: 'Backend geliştirme',
    text: '.NET, ASP.NET Core, C#, REST API, Clean Architecture, CQRS, MediatR ve Entity Framework',
  },
  {
    icon: Database,
    title: 'Veri ve güvenlik',
    text: 'SQL Server, PostgreSQL, veri modelleme, JWT, rol bazlı yetkilendirme ve güvenli işlem akışları',
  },
  {
    icon: ServerCog,
    title: 'Operasyon',
    text: 'Docker, Ubuntu, Hangfire, loglama, CI/CD, reverse proxy ve üretim ortamı yönetimi',
  },
  {
    icon: Users,
    title: 'Ürün ve ekip',
    text: 'Teknik kararları ürün ihtiyacıyla buluşturma, ekip içi iletişim ve uçtan uca sorumluluk',
  },
];

const builtWhysSteps = [
  ['Konu ve kaynak', 'Kanalın gerçek YouTube verisine göre seçilen, viral potansiyeli puanlanan konular; tekrar eden konular kendiliğinden elenir'],
  ['Senaryo ve bilgi kontrolü', 'LLM ile storyboard; her cümle Wikipedia ve güvenilir kaynaklarla ayrı bir editör modelince denetlenir, yanlışlar düzeltilir'],
  ['Kod ile çizilen animasyon', 'Her mekanizma için özgün vektör çizim aileleri; sahibinin eklediği çizimler korumalı önizlemeden geçip üretime katılır'],
  ['Kısa ve uzun format', 'Aynı hattan 30–45 saniyelik dikey Shorts ve 16:9 uzun videolar; kapak yazıları ve yakın planlar otomatik hazırlanır'],
  ['Kalite, onay ve yayın', 'Açılış gücü, tempo, görsel uyum ve özgünlük 100 üzerinden puanlanır; onaylılar YouTube, Instagram ve Facebook’a takvimle gider'],
  ['Analitik geri bildirim', 'İzlenme verisi konu seçimini besler; YouTube’dan kaldırılan video diğer platformlardan da silinir'],
];

const repairTownFacts = [
  ['53 + 24', 'birim testi ve oyun içi otomatik test her sürümde'],
  ['5 saat', 'oyun simülasyonuyla dengelenen ekonomi'],
  ['∞ şehir', 'metropolden sonra uzmanlığı ve havası değişen bölgeler'],
];

function TakoswareMark({ tone = 'light', className = '' }) {
  return <img className={`takosware-mark ${className}`} src={`/assets/takosware-mark-${tone === 'light' ? 'white' : 'black'}.png`} alt="" aria-hidden="true" />;
}

function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu} aria-label="Sayfanın başına git">
        <TakoswareMark className="brand-mark" />
        <span>
          <strong>Takosware</strong>
          <small>Tarık Çetintürk</small>
        </span>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Ana menü" id="site-menu">
        <a href="#hakkimda" onClick={closeMenu}>Hakkımda</a>
        <a href="#deneyim" onClick={closeMenu}>Deneyim</a>
        <a href="#projeler" onClick={closeMenu}>Projeler</a>
        <a href="#iletisim" onClick={closeMenu}>İletişim</a>
      </nav>
      <LanguageSwitch current="tr" />
    </header>
  );
}

function SocialLink({ href, icon: Icon, children, className = '' }) {
  return (
    <a className={`button-link ${className}`} href={href} target="_blank" rel="noreferrer">
      <Icon size={18} aria-hidden="true" />
      {children}
    </a>
  );
}

const makasioFacts = [
  ['2 dk', 'işletme kaydı; ilk ay ücretsiz, kart bilgisi yok'],
  ['0 indirme', 'müşteri randevuyu bağlantıdan alır, SMS ile doğrular'],
  ['3 ekran', 'web paneli, iPhone ve Android aynı API ile çalışır'],
];

function MakasioCaseStudy() {
  return (
    <article className="case-study roomora-case repairtown-case" id="makasio">
      <div className="case-copy">
        <div className="project-brand">
          <img src="/assets/makasio-mark.png" alt="Makasio uygulama simgesi" />
          <div>
            <span className="project-index">01 · Web ve mobil ürün</span>
            <h3>Makasio</h3>
          </div>
        </div>
        <p className="case-lead">
          Berber ve kuaförlerin randevu defterini, takvimini, müşteri listesini ve kasasını tek yerde
          toplayan randevu uygulaması.
        </p>
        <p>
          Müşteri yakındaki salonları görür, hizmeti ve boş saati seçip randevusunu kendisi alır.
          İşletme sahibi gelen müşteriyi iki dokunuşla sıraya ya da koltuğa alır, her çalışan kendi
          takvimini görür, günlük ciro ve giderler yalnızca patronun ekranında durur. Mola, izin ve
          QR afişi de aynı panelden yönetilir.
        </p>
        <p>
          .NET 10 API, SQL Server ve Redis üzerinde çok kiracılı bir altyapı kurdum; web paneli
          Next.js, mobil uygulama Expo ile geliştirildi. Makasio makasio.com’da canlıda, App Store ve
          Google Play yayını hazırlanıyor.
        </p>
        <ul className="fact-list" aria-label="Makasio kısa bilgiler">
          {makasioFacts.map(([value, label]) => (
            <li key={value}><strong>{value}</strong><span>{label}</span></li>
          ))}
        </ul>
        <p className="project-credit"><TakoswareMark /> Bir Takosware ürünü · Tarık Çetintürk</p>
        <div className="tag-list" aria-label="Makasio teknolojileri">
          <span>.NET 10</span><span>SQL Server</span><span>Redis</span><span>Next.js</span><span>Expo</span><span>Docker</span>
        </div>
        <a className="text-link" href="https://makasio.com" target="_blank" rel="noreferrer">
          makasio.com’u aç <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="roomora-showcase" aria-label="Makasio uygulamasından ekranlar">
        <div className="showcase-heading"><span>Müşteri ve işletme</span><span>Mobil</span></div>
        <div className="phone-gallery">
          <figure className="phone-shot"><img src="/assets/makasio-isletmeler.jpg" alt="Makasio: yakındaki berber ve kuaförler listesi" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/makasio-isletme.jpg" alt="Makasio: işletme sayfası, hizmetler ve fiyatlar" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/makasio-panel.jpg" alt="Makasio: işletmenin günlük takvimi" loading="lazy" /></figure>
        </div>
        <p className="showcase-note">Uygulamadan alınmış ekranlar. İşletme ve müşteri bilgileri örnektir.</p>
      </div>
    </article>
  );
}

function RoomoraCaseStudy() {
  return (
    <article className="case-study roomora-case">
      <div className="case-copy">
        <div className="project-brand">
          <img src="/assets/roomora-mark.png" alt="Roomora logosu" loading="lazy" />
          <div>
            <span className="project-index">02 · Mobil ürün</span>
            <h3>Roomora</h3>
          </div>
        </div>
        <p className="case-lead">
          Evde ya da yolculukta birlikte yapılan harcamaları kimin ödediğini ve kime ne kadar
          düştüğünü açıkça gösteren mobil uygulama.
        </p>
        <p>
          Bir evde kira, su ve elektrik faturasını; bir gezide otel, yemek ve ulaşım giderlerini
          aynı mantıkla takip edebilirsiniz. Harcamaya yalnızca ilgili kişileri dahil edebilir,
          borçları kalemlerine kadar inceleyebilir, kısmi ödemeleri kaydedebilirsiniz. Fiş okuma
          ve hızlı harcama akışları da günlük kullanımı kolaylaştırır.
        </p>
        <p>
          React Native ve Expo istemcisini .NET API, SQL Server ve kimlik doğrulama katmanıyla
          birlikte geliştirdim. Roomora bugün iPhone ve Android mağazalarında yayında.
        </p>
        <p className="project-credit"><TakoswareMark /> Bir Takosware projesi · Tarık Çetintürk</p>
        <div className="tag-list" aria-label="Roomora teknolojileri">
          <span>React Native</span><span>Expo</span><span>.NET</span><span>SQL Server</span><span>JWT</span>
        </div>
        <div className="roomora-store-links">
          <a href={roomoraLinks.ios} target="_blank" rel="noreferrer"><Smartphone size={18} /> App Store <ArrowUpRight size={16} /></a>
          <a href={roomoraLinks.android} target="_blank" rel="noreferrer"><Smartphone size={18} /> Google Play <ArrowUpRight size={16} /></a>
        </div>
        <div className="roomora-qr-links" aria-label="Roomora indirme QR kodları">
          <a href={roomoraLinks.ios} target="_blank" rel="noreferrer"><img src="/assets/roomora-ios-qr.png" alt="Roomora App Store bağlantısının QR kodu" loading="lazy" /><span>iPhone</span></a>
          <a href={roomoraLinks.android} target="_blank" rel="noreferrer"><img src="/assets/roomora-android-qr.png" alt="Roomora Google Play bağlantısının QR kodu" loading="lazy" /><span>Android</span></a>
        </div>
        <a className="text-link" href="/roomora/">
          Roomora sayfasını aç <ArrowUpRight size={17} />
        </a>
        <a className="text-link" href="https://github.com/taopato/RoomoraMobile" target="_blank" rel="noreferrer">
          Kaynak kodu incele <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="roomora-showcase" aria-label="Roomora Android uygulamasından örnek ekranlar">
        <div className="showcase-heading"><span>Ev bütçesi</span><span>01 / 02</span></div>
        <div className="phone-gallery">
          <figure className="phone-shot"><img src="/assets/home-tr-01-home.png" alt="Roomora ev ana sayfası, örnek veriler" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/home-tr-03-bills.png" alt="Roomora elektrik, su ve internet faturaları, örnek veriler" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/home-tr-04-balance.png" alt="Roomora kişi bazlı borç ve alacak özeti, örnek veriler" loading="lazy" /></figure>
        </div>
        <div className="showcase-heading"><span>Gezi hesabı</span><span>02 / 02</span></div>
        <div className="phone-gallery trip-gallery">
          <figure className="phone-shot"><img src="/assets/trip-tr-02-home.png" alt="Roomora gezi ana sayfası, örnek veriler" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/trip-tr-03-expenses.png" alt="Roomora gezi harcamaları, örnek veriler" loading="lazy" /></figure>
        </div>
        <p className="showcase-note">Android uygulamasından alınmış ekranlar. Kişi ve tutarlar örnektir.</p>
      </div>
    </article>
  );
}

function RepairTownCaseStudy() {
  return (
    <article className="case-study roomora-case repairtown-case" id="repair-town">
      <div className="case-copy">
        <div className="project-brand">
          <img src="/assets/repairtown-mark.png" alt="Repair Town oyun simgesi" loading="lazy" />
          <div>
            <span className="project-index">03 · Mobil oyun</span>
            <h3>Repair Town</h3>
          </div>
        </div>
        <p className="case-lead">
          Küçük bir tamir atölyesini şehir şehir büyüyen bir tamir zincirine dönüştürdüğün, tek elle
          dikey oynanan bir işletme oyunu.
        </p>
        <p>
          Müşteriler bozuk blenderlarını, telefonlarını, bilgisayarlarını ve bisikletlerini getirir;
          oyuncu doğru anda dokunarak tamiri hızlandırır, kazancıyla tezgâh kurar, ustalarını eğitir ve
          yeni dükkânlar açar. Metropolden sonra her bölgenin kendi uzmanlığı ve havası var, böylece
          her şehirde en iyi strateji değişir.
        </p>
        <p>
          Unity 6 ve C# ile uçtan uca geliştirdim: ekonomi ve oturum simülatörü, müşteri ve kuyruk
          akışı, vardiyalar ve yan oyunlar, şehir ilerlemesi, kayıt sistemi, ödüllü reklam ve uygulama
          içi satın alma. iOS derlemesi Mac gerektirmeden GitHub Actions üzerinde imzalanıp
          TestFlight’a gidiyor.
        </p>
        <ul className="fact-list" aria-label="Repair Town kısa bilgiler">
          {repairTownFacts.map(([value, label]) => (
            <li key={value}><strong>{value}</strong><span>{label}</span></li>
          ))}
        </ul>
        <p className="project-credit"><TakoswareMark /> Bir Takosware oyunu · Tarık Çetintürk</p>
        <div className="tag-list" aria-label="Repair Town teknolojileri">
          <span>Unity 6</span><span>C#</span><span>URP</span><span>GitHub Actions</span><span>AdMob</span><span>IAP</span>
        </div>
        <p className="status-note"><Gamepad2 size={17} aria-hidden="true" /> TestFlight’ta; App Store ve Google Play yayını hazırlanıyor.</p>
        <a className="text-link" href="/repairtown">
          Oyunun sayfasını aç <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="roomora-showcase" aria-label="Repair Town oyunundan ekranlar">
        <div className="showcase-heading"><span>Atölyeden şehre</span><span>Oyun içi</span></div>
        <div className="phone-gallery">
          <figure className="phone-shot"><img src="/assets/repairtown-workshop.jpg" alt="Repair Town: müşterilerle dolu ev aletleri atölyesi" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/repairtown-town.jpg" alt="Repair Town: telefon servisi ve şehir görünümü" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/repairtown-wheel.jpg" alt="Repair Town: Usta Çarkı yan oyunu" loading="lazy" /></figure>
        </div>
        <p className="showcase-note">Oyunun kendi motorundan alınmış ekranlar.</p>
      </div>
    </article>
  );
}

const dragonKebabFacts = [
  ['5 bölge', 'Orman, Buz, Ateş, Çöl ve Ejder Dağı; her birinin kendi mutfağı'],
  ['58', 'otomatik test ve her bölgede uzun otomatik oyun koşusu'],
  ['2 dil', 'Türkçe ve İngilizce, aynı yapıdan'],
];

function DragonKebabCaseStudy() {
  return (
    <article className="case-study roomora-case repairtown-case" id="ejderha-kebapcisi">
      <div className="case-copy">
        <div className="project-brand">
          <img src="/assets/dragonkebab-mark.png" alt="Ejderha Kebapçısı oyun simgesi" loading="lazy" />
          <div>
            <span className="project-index">04 · Mobil oyun</span>
            <h3>Ejderha Kebapçısı</h3>
          </div>
        </div>
        <p className="case-lead">
          Bir dağ köyünde kebapçı açıp ejderha avladığın, köyünü ejderha sürülerine karşı savunduğun
          bir idle arcade oyunu. Mağazadaki adı Dragon Kebab Tycoon.
        </p>
        <p>
          Oyuncu ormana girip küçük ejderhaları yener, düşen eti sırtına yığar, ocakta şişe çevirir
          ve sıradaki şövalyelere satar. Kazancıyla aşçı, kasiyer, okçu kulesi, sur ve kışla açar.
          Belirli aralıklarla köye saldırı gelir; savunmada düşen ejderhalar da et bıraktığı için
          savunma aynı zamanda üretimdir. Köy büyüdükçe yeni bölgeler ve tarifler açılır.
        </p>
        <p>
          Unity 6 ve C# ile geliştirdim: taşıma ve istasyon sistemi, işçi yapay zekâsı, dalga ve
          bölge ilerlemesi, kayıt yedeği, çevrimdışı kazanç ve ödüllü reklam. iOS derlemesi GitHub
          Actions üzerinde imzalanıp TestFlight’a gidiyor.
        </p>
        <ul className="fact-list" aria-label="Ejderha Kebapçısı kısa bilgiler">
          {dragonKebabFacts.map(([value, label]) => (
            <li key={value}><strong>{value}</strong><span>{label}</span></li>
          ))}
        </ul>
        <p className="project-credit"><TakoswareMark /> Bir Takosware oyunu · Tarık Çetintürk</p>
        <div className="tag-list" aria-label="Ejderha Kebapçısı teknolojileri">
          <span>Unity 6</span><span>C#</span><span>URP</span><span>GitHub Actions</span><span>AdMob</span>
        </div>
        <p className="status-note"><Gamepad2 size={17} aria-hidden="true" /> TestFlight’ta; App Store ve Google Play yayını hazırlanıyor.</p>
      </div>

      <div className="roomora-showcase" aria-label="Ejderha Kebapçısı oyunundan ekranlar">
        <div className="showcase-heading"><span>Köyden ejder dağına</span><span>Oyun içi</span></div>
        <div className="phone-gallery">
          <figure className="phone-shot"><img src="/assets/dragonkebab-village.jpg" alt="Ejderha Kebapçısı: orman köyünde kebapçı ve müşteriler" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/dragonkebab-king.jpg" alt="Ejderha Kebapçısı: Ejder Kral'a karşı savunma" loading="lazy" /></figure>
          <figure className="phone-shot"><img src="/assets/dragonkebab-ice.jpg" alt="Ejderha Kebapçısı: Buz bölgesindeki köy" loading="lazy" /></figure>
        </div>
        <p className="showcase-note">Oyunun kendi motorundan alınmış ekranlar.</p>
      </div>
    </article>
  );
}

function GezentiCaseStudy() {
  return (
    <article className="case-study gezenti-case">
      <div className="case-media gezenti-media">
        <figure className="gezenti-desktop-shot">
          <img src="/assets/gezzenti-desktop.webp" alt="Gezzenti canlı web uygulamasının masaüstü ana sayfası" loading="lazy" />
        </figure>
        <figure className="gezenti-mobile-shot">
          <img src="/assets/gezzenti-mobile.webp" alt="Gezzenti canlı web uygulamasının mobil ana sayfası" loading="lazy" />
        </figure>
      </div>
      <div className="case-copy">
        <span className="project-index">05 · TÜBİTAK ekip projesi</span>
        <h3>Gezzenti</h3>
        <p className="case-lead">
          Kullanıcının ilgi alanı, konumu ve bütçesine göre keşfedilecek yerleri bir araya getiren
          sosyal gezi platformu.
        </p>
        <p>
          Trakya Üniversitesi TÜBİTAK ekibiyle geliştirilen projede backend geliştirici olarak
          kullanıcı, mekan, kategori, yorum, puan, favori ve tercih akışlarını ele aldım; yönetim
          ekibinde de aktif rol üstlendim. .NET 8, SQL Server, MongoDB ve JWT ile kurulan sistem
          canlıya alınarak kullanılmaya başlandı.
        </p>
        <div className="tag-list" aria-label="Gezzenti teknolojileri">
          <span>.NET 8</span><span>SQL Server</span><span>MongoDB</span><span>JWT</span><span>REST API</span>
        </div>
        <a className="text-link" href="https://gezzenti.com/" target="_blank" rel="noreferrer">
          Canlı projeyi aç <ArrowUpRight size={17} />
        </a>
      </div>
    </article>
  );
}

const builtWhysShorts = [
  ['builtwhys-short-airbag.jpg', 'Shorts karesi: hava yastığının çarpışma sensörü'],
  ['builtwhys-short-tablesaw.jpg', 'Shorts karesi: masa testeresi parmağa değince sigorta atar'],
  ['builtwhys-short-microwave.jpg', 'Shorts karesi: mikrodalga fırının 2,45 GHz frekansı'],
  ['builtwhys-short-door.jpg', 'Shorts karesi: acil durumda katlanan döner kapı'],
];

function BuiltWhysCaseStudy() {
  return (
    <article className="case-study builtwhys-case">
      <div className="case-copy">
        <span className="project-index">06 · Otomasyon ürünü</span>
        <h3>BuiltWhys Shorts Factory</h3>
        <p className="case-lead">
          Gündelik nesnelerin neden öyle tasarlandığını anlatan İngilizce YouTube Shorts ve uzun
          videoları konudan yayına kadar kendi kendine üreten bir video fabrikası ve kontrol merkezi.
        </p>
        <p>
          Sunucuda Docker servisleri olarak çalışan Python stüdyo; senaryoyu yazar, bilgileri
          kaynaklarla doğrular, mekanizmayı kodla çizip animasyona çevirir, seslendirir ve kaliteyi
          puanlar. Türkçe kontrol merkezinde fabrikanın hangi istasyonda olduğu canlı görünür; tek
          tuşla onaylanan videolar takvime girer. Sahibi haftada bir konu ve çizim listesini panele
          yapıştırır, gerisini fabrika yapar. Video başı ve aylık yapay zekâ bütçesi sınırlıdır.
        </p>
        <ol className="process-list">
          {builtWhysSteps.map(([title, text], index) => (
            <li key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><strong>{title}</strong><p>{text}</p></div>
            </li>
          ))}
        </ol>
        <div className="tag-list" aria-label="BuiltWhys teknolojileri">
          <span>Python</span><span>FastAPI</span><span>Claude API</span><span>FFmpeg</span><span>Docker</span><span>YouTube · Meta API</span>
        </div>
        <a className="text-link" href="https://www.youtube.com/channel/UC_owbRSmCX1dtpXXN5VX3MQ" target="_blank" rel="noreferrer">
          BuiltWhys kanalını izle <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="case-media builtwhys-media">
        <img src="/assets/builtwhys-control.webp" alt="BuiltWhys kontrol merkezi: canlı fabrika hattı ve üretim durumu" loading="lazy" />
        <img src="/assets/builtwhys-review.webp" alt="BuiltWhys video havuzu: puanlanmış, onay bekleyen videolar" loading="lazy" />
      </div>
      <figure className="builtwhys-reel" aria-label="BuiltWhys fabrikasından çıkan videolardan kareler">
        <figcaption>
          <strong>Fabrikadan çıkan videolar</strong>
          <span>Her sahne kodla çizilir ve canlandırılır; aynı konu hem dikey Shorts hem 16:9 uzun video olur.</span>
        </figcaption>
        <div className="reel-shorts">
          <span className="reel-label">Shorts · 9:16</span>
          {builtWhysShorts.map(([file, alt]) => (
            <img key={file} src={`/assets/${file}`} alt={alt} width="432" height="768" loading="lazy" />
          ))}
        </div>
        <div className="reel-long">
          <span className="reel-label">Uzun video · 16:9</span>
          <img src="/assets/builtwhys-long-engine.jpg" alt="Uzun video karesi: dört zamanlı motorda güç zamanı, sahne 02/06" width="1280" height="720" loading="lazy" />
        </div>
      </figure>
    </article>
  );
}

export function App() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><TakoswareMark /> .NET Backend ve Mobil Uygulama Geliştirici</p>
              <h1 id="hero-title">Tarık Çetintürk</h1>
              <p className="hero-intro">
                Yazılımı yalnızca çalışan kod olarak görmüyorum. Bir fikrin veri modelinden
                ekrandaki son dokunuşuna, yayından sonraki bakımına kadar bütün yolculuğuyla
                ilgileniyorum. Kurumsal .NET sistemlerinde de kendi Takosware ürünlerimde de
                aynı merakla çalışıyorum.
              </p>
              <div className="hero-actions">
                <a className="button-link primary" href="#projeler">
                  Projeleri incele <ArrowDown size={18} />
                </a>
                <SocialLink href={profileLinks.linkedin} icon={Linkedin}>LinkedIn</SocialLink>
                <SocialLink href={profileLinks.cv} icon={FileText}>CV'yi indir</SocialLink>
              </div>
              <div className="hero-facts" aria-label="Kısa bilgiler">
                <span><BriefcaseBusiness size={17} /> Backend Developer</span>
                <span><Network size={17} /> Takosware kurucusu</span>
                <span><GraduationCap size={17} /> Trakya Üniversitesi</span>
              </div>
            </div>
            <figure className="hero-portrait">
              <img src="/assets/tarik-cetinturk.jpg" alt="Tarık Çetintürk portresi" />
              <figcaption>Edremit, Balıkesir</figcaption>
            </figure>
          </div>
          <a className="scroll-cue" href="#hakkimda" aria-label="Hakkımda bölümüne git">
            Devam et <ArrowDown size={16} />
          </a>
        </section>

        <section className="about section" id="hakkimda">
          <div className="section-heading">
            <p className="kicker">Hakkımda</p>
            <h2>Teknik derinlik, ürün bakışı ve işi sahiplenme.</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p className="large-copy">
                Bir özelliği yalnızca kodlamakla değil; doğru veri modeli, güvenli API, izlenebilir
                operasyon ve kullanıcıya ulaşan son deneyimle birlikte ele alıyorum.
              </p>
              <p>
                Profesyonel olarak kurumsal lojistik backend sistemleri geliştirdim; Takosware çatısı
                altında da kendi ürünlerimi geliştiriyorum. Ekip içinde açık iletişime, ölçülebilir
                ilerlemeye ve üretim ortamında sürdürülebilecek çözümlere önem veriyorum.
              </p>
              <p>
                Benim için iyi mühendislik, yalnızca çalışan bir API teslim etmek değil. Bir kullanıcı
                hatayı bildirdiğinde nedenini bulabilmek, veriyi güvenle korumak ve ürünü ilk sürümden
                sonraki aylarda da geliştirebilmektir. .NET tarafındaki işimle Makasio ve Roomora gibi kendi
                ürünlerimde bu yaklaşımı aynı ciddiyetle uyguluyorum.
              </p>
            </div>
            <aside className="principles" aria-label="Çalışma yaklaşımı">
              <p><ShieldCheck size={20} /><span><strong>Güvenilir altyapı</strong>Hata senaryoları ve veri bütünlüğü en baştan düşünülür.</span></p>
              <p><Workflow size={20} /><span><strong>Uçtan uca bakış</strong>API'den dağıtıma kadar akışın tamamı sahiplenilir.</span></p>
              <p><Sparkles size={20} /><span><strong>Sade ürün deneyimi</strong>Teknik karmaşıklık kullanıcıya yük edilmez.</span></p>
            </aside>
          </div>
        </section>

        <section className="skills-band" aria-label="Teknik yetkinlikler">
          <div className="skills-inner">
            {skillGroups.map(({ icon: Icon, title, text }) => (
              <article className="skill-item" key={title}>
                <Icon size={23} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section" id="deneyim">
          <div className="section-heading split-heading">
            <div>
              <p className="kicker">Deneyim ve eğitim</p>
              <h2>Bugünkü çalışma biçimimi oluşturan yol.</h2>
            </div>
            <p>
              Kurumsal sistemlerden öğrendiklerimi kendi ürünlerime, ürün geliştirirken kazandığım
              çevikliği de profesyonel işime taşıyorum.
            </p>
          </div>

          <div className="journey-grid">
            <article className="journey-column">
              <div className="journey-label"><BriefcaseBusiness size={18} /> Profesyonel deneyim</div>
              <div className="journey-entry">
                <span className="entry-date">2024 – 2026</span>
                <h3>Backend Developer · Ege Yurt Grup — Kamyoon</h3>
                <p className="entry-subtitle">Nakliye yönetim sistemi (TMS) · Stajyer olarak başladım, Kamyoon SaaS ve AL Kamyoon backend'inin sorumlusu oldum</p>
                <p>
                  Kamyoon, taşıma talebinden araç ve sefer planlamasına; saha evrakından navlun
                  mutabakatı ve faturaya kadar lojistik operasyonlarını tek akışta buluşturan bir
                  platform. Arkas Lojistik için uyarlanan liman operasyonu da şirketin kamuya açık
                  referansları arasında yer alıyor.
                </p>
                <p>
                  Çok kiracılı (multi-tenant) Kamyoon SaaS'ta ve Arkas Lojistik'e özel AL Kamyoon
                  kurulumunda C#/.NET servisleri, finans akışları (navlun, mutabakat, faturalama),
                  entegrasyonlar, SQL veri akışları, arka plan işleri, loglama ve dağıtım süreçleri
                  üzerinde çalıştım. Farklı ekiplerin aynı veriye güvenmesi
                  gereken bir üründe doğruluk, izlenebilirlik ve bakım kolaylığı benim için günlük
                  mühendislik kararları. İç operasyon ayrıntılarını paylaşmıyorum.
                </p>
                <a className="experience-link" href="https://www.kamyoon.com/" target="_blank" rel="noreferrer">Kamyoon'u incele <ArrowUpRight size={15} /></a>
              </div>
              <div className="journey-entry">
                <span className="entry-date">Bağımsız ürünler</span>
                <h3 className="with-mark"><TakoswareMark tone="dark" /> Takosware</h3>
                <p>
                  Makasio, Roomora, Repair Town, Ejderha Kebapçısı ve BuiltWhys gibi ürünlerde fikir, tasarım, backend, mobil
                  istemci, oyun geliştirme, sunucu, dağıtım ve ürün kararlarını uçtan uca yönetiyorum.
                </p>
              </div>
            </article>

            <article className="journey-column education-column">
              <div className="journey-label"><GraduationCap size={18} /> Eğitim ve topluluk</div>
              <div className="journey-entry current">
                <span className="entry-date">Devam ediyor</span>
                <h3>Trakya Üniversitesi</h3>
                <p className="entry-subtitle">Bilişim Sistemleri ve Yönetimi</p>
                <p>
                  Geçirdiğim trafik kazasının ardından üçüncü sınıfta yatay geçiş yaparak eğitimime
                  Trakya Üniversitesi'nde devam ettim. Bu değişim, yazılım çalışmalarımı bırakmak
                  yerine daha disiplinli ve ürün odaklı sürdürdüğüm yeni bir dönem oldu.
                </p>
              </div>
              <div className="journey-entry">
                <span className="entry-date">2020 · Başlangıç</span>
                <h3>Doğu Akdeniz Üniversitesi</h3>
                <p className="entry-subtitle">Matematik ve Bilgisayar Bilimleri (İngilizce) · %100 burs</p>
                <p>Algoritma, matematiksel düşünme ve bilgisayar bilimleri temellerimi burada oluşturdum.</p>
              </div>
              <div className="journey-entry compact-entry">
                <span className="entry-date">Topluluk</span>
                <h3>Trakya Üniversitesi TÜBİTAK Topluluğu</h3>
                <p>Yönetim ekibinde görev alıyor, ekip projelerinin teknik ve organizasyonel süreçlerine katkı sağlıyorum.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="projects" id="projeler">
          <div className="projects-intro section">
            <div className="section-heading split-heading light-heading">
              <div>
                <p className="kicker with-mark"><TakoswareMark /> Seçili projeler</p>
                <h2>Kodun ötesinde, çalışan ürünler.</h2>
              </div>
              <p>
                Her proje farklı bir problemi çözüyor; ortak noktaları gerçek kullanım senaryoları,
                sürdürülebilir altyapı ve dikkatle kurulmuş ürün akışları.
              </p>
            </div>
          </div>
          <div className="case-list">
            <MakasioCaseStudy />
            <RoomoraCaseStudy />
            <RepairTownCaseStudy />
            <DragonKebabCaseStudy />
            <GezentiCaseStudy />
            <BuiltWhysCaseStudy />
          </div>
        </section>

        <section className="services section" id="hizmetler">
          <div className="section-heading">
            <p className="kicker">Neler yapabilirim</p>
            <h2>Backend, mobil uygulama ve otomasyon geliştirme.</h2>
          </div>
          <div className="service-grid">
            {services.map(({ title, text }) => (
              <article key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <h2 className="answers-title">Kısa cevaplar</h2>
          <div className="answer-list">
            {answers.map(({ question, answer }) => (
              <article key={question}><h3>{question}</h3><p>{answer}</p></article>
            ))}
          </div>
        </section>

        <section className="contact section" id="iletisim">
          <div className="contact-copy">
            <p className="kicker">İletişim</p>
            <h2>Bir ürün, ekip ya da teknik problem hakkında konuşalım.</h2>
            <p>
              Backend geliştirme, ürün mühendisliği ve otomasyon projeleri için bana e-posta,
              LinkedIn veya GitHub üzerinden ulaşabilirsin.
            </p>
          </div>
          <div className="contact-actions">
            <a className="contact-row" href={profileLinks.mail}>
              <span><Mail size={20} /><strong>E-posta</strong></span>
              <span>destek@takosware.com <ArrowRight size={18} /></span>
            </a>
            <a className="contact-row" href={profileLinks.linkedin} target="_blank" rel="noreferrer">
              <span><Linkedin size={20} /><strong>LinkedIn</strong></span>
              <span>Tarık Çetintürk <ArrowUpRight size={18} /></span>
            </a>
            <a className="contact-row" href={profileLinks.cv} target="_blank" rel="noreferrer">
              <span><FileText size={20} /><strong>CV</strong></span>
              <span>PDF olarak indir <ArrowUpRight size={18} /></span>
            </a>
            <a className="contact-row" href={profileLinks.github} target="_blank" rel="noreferrer">
              <span><Github size={20} /><strong>GitHub</strong></span>
              <span>taopato <ArrowUpRight size={18} /></span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p className="footer-brand"><TakoswareMark /> <span suppressHydrationWarning>{`© ${new Date().getFullYear()} Takosware · Tarık Çetintürk`}</span></p>
        <a href="/en/?lang=en" hrefLang="en" lang="en">English</a>
        <a href="#top">Yukarı dön <ArrowUpRight size={15} /></a>
      </footer>
    </>
  );
}
