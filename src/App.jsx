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
import { en } from './content/en.js';
import { tr } from './content/tr.js';

const profileLinks = {
  linkedin: 'https://www.linkedin.com/in/tarik-cetint%C3%BCrk/',
  github: 'https://github.com/taopato',
  mail: 'mailto:destek@takosware.com',
};

const roomoraLinks = {
  ios: 'https://apps.apple.com/app/id6800784560',
  android: 'https://play.google.com/store/apps/details?id=com.taopato.roomora',
};

const factIcons = [BriefcaseBusiness, Network, GraduationCap];
const principleIcons = [ShieldCheck, Workflow, Sparkles];
const skillIcons = [Code2, Database, ServerCog, Users];

function TakoswareMark({ tone = 'light', className = '' }) {
  return <img className={`takosware-mark ${className}`} src={`/assets/takosware-mark-${tone === 'light' ? 'white' : 'black'}.png`} alt="" aria-hidden="true" />;
}

function Header({ t }) {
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
      <a className="brand" href="#top" onClick={closeMenu} aria-label={t.header.toTop}>
        <TakoswareMark className="brand-mark" />
        <span>
          <strong>Takosware</strong>
          <small>Tarık Çetintürk</small>
        </span>
      </a>

      <button
        className="menu-button"
        type="button"
        aria-label={open ? t.header.closeMenu : t.header.openMenu}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={open ? 'site-nav is-open' : 'site-nav'} aria-label={t.header.menuLabel} id="site-menu">
        {['about', 'experience', 'projects', 'contact'].map((key) => (
          <a href={`#${t.ids[key]}`} onClick={closeMenu} key={key}>{t.header[key]}</a>
        ))}
      </nav>
      <LanguageSwitch current={t.lang} />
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

function ProjectBrand({ icon, alt, index, name, lazy = true }) {
  return (
    <div className="project-brand">
      <img src={`/assets/${icon}`} alt={alt} loading={lazy ? 'lazy' : undefined} />
      <div>
        <span className="project-index">{index}</span>
        <h3>{name}</h3>
      </div>
    </div>
  );
}

function FactList({ label, facts }) {
  return (
    <ul className="fact-list" aria-label={label}>
      {facts.map(([value, text]) => (
        <li key={value}><strong>{value}</strong><span>{text}</span></li>
      ))}
    </ul>
  );
}

function TagList({ label, tags }) {
  return (
    <div className="tag-list" aria-label={label}>
      {tags.map((tag) => <span key={tag}>{tag}</span>)}
    </div>
  );
}

function PhoneGallery({ shots, className = '' }) {
  return (
    <div className={`phone-gallery${className}`}>
      {shots.map(([file, alt]) => (
        <figure className="phone-shot" key={file}><img src={`/assets/${file}`} alt={alt} loading="lazy" /></figure>
      ))}
    </div>
  );
}

function ProjectCredit({ children }) {
  return <p className="project-credit"><TakoswareMark /> {`${children} · Tarık Çetintürk`}</p>;
}

function MakasioCaseStudy({ t }) {
  const p = t.makasio;
  return (
    <article className="case-study roomora-case repairtown-case" id="makasio">
      <div className="case-copy">
        <ProjectBrand icon="makasio-mark.png" alt={p.iconAlt} index={p.index} name="Makasio" lazy={false} />
        <p className="case-lead">{p.lead}</p>
        {p.paragraphs.map((text) => <p key={text}>{text}</p>)}
        <FactList label={p.factsLabel} facts={p.facts} />
        <ProjectCredit>{t.projects.credit.product}</ProjectCredit>
        <TagList label={p.techLabel} tags={['.NET 10', 'SQL Server', 'Redis', 'Next.js', 'Expo', 'Docker']} />
        <a className="text-link" href="https://makasio.com" target="_blank" rel="noreferrer">
          {p.link} <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="roomora-showcase" aria-label={p.showcaseLabel}>
        <div className="showcase-heading"><span>{p.heading[0]}</span><span>{p.heading[1]}</span></div>
        <PhoneGallery shots={p.shots} />
        <p className="showcase-note">{p.note}</p>
      </div>
    </article>
  );
}

function RoomoraCaseStudy({ t }) {
  const p = t.roomora;
  return (
    <article className="case-study roomora-case">
      <div className="case-copy">
        <ProjectBrand icon="roomora-mark.png" alt={p.iconAlt} index={p.index} name="Roomora" />
        <p className="case-lead">{p.lead}</p>
        {p.paragraphs.map((text) => <p key={text}>{text}</p>)}
        <ProjectCredit>{t.projects.credit.project}</ProjectCredit>
        <TagList label={p.techLabel} tags={['React Native', 'Expo', '.NET', 'SQL Server', 'JWT']} />
        <div className="roomora-store-links">
          <a href={roomoraLinks.ios} target="_blank" rel="noreferrer"><Smartphone size={18} /> App Store <ArrowUpRight size={16} /></a>
          <a href={roomoraLinks.android} target="_blank" rel="noreferrer"><Smartphone size={18} /> Google Play <ArrowUpRight size={16} /></a>
        </div>
        <div className="roomora-qr-links" aria-label={p.qrLabel}>
          <a href={roomoraLinks.ios} target="_blank" rel="noreferrer"><img src="/assets/roomora-ios-qr.png" alt={p.qrIos} loading="lazy" /><span>iPhone</span></a>
          <a href={roomoraLinks.android} target="_blank" rel="noreferrer"><img src="/assets/roomora-android-qr.png" alt={p.qrAndroid} loading="lazy" /><span>Android</span></a>
        </div>
        <a className="text-link" href="/roomora/">
          {p.page} <ArrowUpRight size={17} />
        </a>
        <a className="text-link" href="https://github.com/taopato/RoomoraMobile" target="_blank" rel="noreferrer">
          {p.source} <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="roomora-showcase" aria-label={p.showcaseLabel}>
        <div className="showcase-heading"><span>{p.homeHeading}</span><span>01 / 02</span></div>
        <PhoneGallery shots={p.homeShots} />
        <div className="showcase-heading"><span>{p.tripHeading}</span><span>02 / 02</span></div>
        <PhoneGallery shots={p.tripShots} className=" trip-gallery" />
        <p className="showcase-note">{p.note}</p>
      </div>
    </article>
  );
}

function GameCaseStudy({ t, p, id, name, icon, tags, page }) {
  return (
    <article className="case-study roomora-case repairtown-case" id={id}>
      <div className="case-copy">
        <ProjectBrand icon={icon} alt={p.iconAlt} index={p.index} name={name} />
        <p className="case-lead">{p.lead}</p>
        {p.paragraphs.map((text) => <p key={text}>{text}</p>)}
        <FactList label={p.factsLabel} facts={p.facts} />
        <ProjectCredit>{t.projects.credit.game}</ProjectCredit>
        <TagList label={p.techLabel} tags={tags} />
        <p className="status-note"><Gamepad2 size={17} aria-hidden="true" /> {t.projects.gameStatus}</p>
        {page && (
          <a className="text-link" href={page}>
            {p.page} <ArrowUpRight size={17} />
          </a>
        )}
      </div>

      <div className="roomora-showcase" aria-label={p.showcaseLabel}>
        <div className="showcase-heading"><span>{p.heading}</span><span>{t.projects.inGame}</span></div>
        <PhoneGallery shots={p.shots} />
        <p className="showcase-note">{t.projects.gameNote}</p>
      </div>
    </article>
  );
}

function GezentiCaseStudy({ t }) {
  const p = t.gezzenti;
  return (
    <article className="case-study gezenti-case">
      <div className="case-media gezenti-media">
        <figure className="gezenti-desktop-shot">
          <img src="/assets/gezzenti-desktop.webp" alt={p.desktopAlt} loading="lazy" />
        </figure>
        <figure className="gezenti-mobile-shot">
          <img src="/assets/gezzenti-mobile.webp" alt={p.mobileAlt} loading="lazy" />
        </figure>
      </div>
      <div className="case-copy">
        <span className="project-index">{p.index}</span>
        <h3>Gezzenti</h3>
        <p className="case-lead">{p.lead}</p>
        <p>{p.text}</p>
        <TagList label={p.techLabel} tags={['.NET 8', 'SQL Server', 'MongoDB', 'JWT', 'REST API']} />
        <a className="text-link" href="https://gezzenti.com/" target="_blank" rel="noreferrer">
          {p.link} <ArrowUpRight size={17} />
        </a>
      </div>
    </article>
  );
}

function BuiltWhysCaseStudy({ t }) {
  const p = t.builtWhys;
  return (
    <article className="case-study builtwhys-case">
      <div className="case-copy">
        <span className="project-index">{p.index}</span>
        <h3>BuiltWhys Shorts Factory</h3>
        <p className="case-lead">{p.lead}</p>
        <p>{p.text}</p>
        <ol className="process-list">
          {p.steps.map(([title, text], index) => (
            <li key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><strong>{title}</strong><p>{text}</p></div>
            </li>
          ))}
        </ol>
        <TagList label={p.techLabel} tags={['Python', 'FastAPI', 'Claude API', 'FFmpeg', 'Docker', 'YouTube · Meta API']} />
        <a className="text-link" href="https://www.youtube.com/channel/UC_owbRSmCX1dtpXXN5VX3MQ" target="_blank" rel="noreferrer">
          {p.link} <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="case-media builtwhys-media">
        <img src="/assets/builtwhys-control.webp" alt={p.controlAlt} loading="lazy" />
        <img src="/assets/builtwhys-review.webp" alt={p.reviewAlt} loading="lazy" />
      </div>
      <figure className="builtwhys-reel" aria-label={p.reelLabel}>
        <figcaption>
          <strong>{p.reelTitle}</strong>
          <span>{p.reelText}</span>
        </figcaption>
        <div className="reel-shorts">
          <span className="reel-label">{p.shortsLabel}</span>
          {p.shorts.map(([file, alt]) => (
            <img key={file} src={`/assets/${file}`} alt={alt} width="432" height="768" loading="lazy" />
          ))}
        </div>
        <div className="reel-long">
          <span className="reel-label">{p.longLabel}</span>
          <img src="/assets/builtwhys-long-engine.jpg" alt={p.longAlt} width="1280" height="720" loading="lazy" />
        </div>
      </figure>
    </article>
  );
}

export function App({ lang = 'tr' }) {
  const t = lang === 'en' ? en : tr;
  const { kamyoon, takosware, trakya, emu, community } = t.experience;

  return (
    <>
      <Header t={t} />
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><TakoswareMark /> {t.hero.eyebrow}</p>
              <h1 id="hero-title">Tarık Çetintürk</h1>
              <p className="hero-intro">{t.hero.intro}</p>
              <div className="hero-actions">
                <a className="button-link primary" href={`#${t.ids.projects}`}>
                  {t.hero.viewProjects} <ArrowDown size={18} />
                </a>
                <SocialLink href={profileLinks.linkedin} icon={Linkedin}>LinkedIn</SocialLink>
                <SocialLink href={t.cv} icon={FileText}>{t.hero.downloadCv}</SocialLink>
              </div>
              <div className="hero-facts" aria-label={t.hero.factsLabel}>
                {t.hero.facts.map((fact, index) => {
                  const Icon = factIcons[index];
                  return <span key={fact}><Icon size={17} /> {fact}</span>;
                })}
              </div>
            </div>
            <figure className="hero-portrait">
              <img src="/assets/tarik-cetinturk.jpg" alt={t.hero.portraitAlt} />
              <figcaption>{t.hero.location}</figcaption>
            </figure>
          </div>
          <a className="scroll-cue" href={`#${t.ids.about}`} aria-label={t.hero.scrollLabel}>
            {t.hero.scroll} <ArrowDown size={16} />
          </a>
        </section>

        <section className="about section" id={t.ids.about}>
          <div className="section-heading">
            <p className="kicker">{t.about.kicker}</p>
            <h2>{t.about.title}</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p className="large-copy">{t.about.lead}</p>
              {t.about.paragraphs.map((text) => <p key={text}>{text}</p>)}
            </div>
            <aside className="principles" aria-label={t.about.principlesLabel}>
              {t.about.principles.map(([title, text], index) => {
                const Icon = principleIcons[index];
                return <p key={title}><Icon size={20} /><span><strong>{title}</strong>{text}</span></p>;
              })}
            </aside>
          </div>
        </section>

        <section className="skills-band" aria-label={t.skillsLabel}>
          <div className="skills-inner">
            {t.skills.map(([title, text], index) => {
              const Icon = skillIcons[index];
              return (
                <article className="skill-item" key={title}>
                  <Icon size={23} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="experience section" id={t.ids.experience}>
          <div className="section-heading split-heading">
            <div>
              <p className="kicker">{t.experience.kicker}</p>
              <h2>{t.experience.title}</h2>
            </div>
            <p>{t.experience.intro}</p>
          </div>

          <div className="journey-grid">
            <article className="journey-column">
              <div className="journey-label"><BriefcaseBusiness size={18} /> {t.experience.workLabel}</div>
              <div className="journey-entry">
                <span className="entry-date">{kamyoon.date}</span>
                <h3>{kamyoon.title}</h3>
                <p className="entry-subtitle">{kamyoon.subtitle}</p>
                {kamyoon.paragraphs.map((text) => <p key={text}>{text}</p>)}
                <a className="experience-link" href="https://www.kamyoon.com/" target="_blank" rel="noreferrer">{kamyoon.link} <ArrowUpRight size={15} /></a>
              </div>
              <div className="journey-entry">
                <span className="entry-date">{takosware.date}</span>
                <h3 className="with-mark"><TakoswareMark tone="dark" /> Takosware</h3>
                <p>{takosware.text}</p>
              </div>
            </article>

            <article className="journey-column education-column">
              <div className="journey-label"><GraduationCap size={18} /> {t.experience.educationLabel}</div>
              <div className="journey-entry current">
                <span className="entry-date">{trakya.date}</span>
                <h3>{trakya.title}</h3>
                <p className="entry-subtitle">{trakya.subtitle}</p>
                <p>{trakya.text}</p>
              </div>
              <div className="journey-entry">
                <span className="entry-date">{emu.date}</span>
                <h3>{emu.title}</h3>
                <p className="entry-subtitle">{emu.subtitle}</p>
                <p>{emu.text}</p>
              </div>
              <div className="journey-entry compact-entry">
                <span className="entry-date">{community.date}</span>
                <h3>{community.title}</h3>
                <p>{community.text}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="projects" id={t.ids.projects}>
          <div className="projects-intro section">
            <div className="section-heading split-heading light-heading">
              <div>
                <p className="kicker with-mark"><TakoswareMark /> {t.projects.kicker}</p>
                <h2>{t.projects.title}</h2>
              </div>
              <p>{t.projects.intro}</p>
            </div>
          </div>
          <div className="case-list">
            <MakasioCaseStudy t={t} />
            <RoomoraCaseStudy t={t} />
            <GameCaseStudy t={t} p={t.repairTown} id="repair-town" name="Repair Town" icon="repairtown-mark.png" tags={['Unity 6', 'C#', 'URP', 'GitHub Actions', 'AdMob', 'IAP']} page="/repairtown" />
            <GameCaseStudy t={t} p={t.dragon} id={t.ids.dragon} name={t.dragon.name} icon="dragonkebab-mark.png" tags={['Unity 6', 'C#', 'URP', 'GitHub Actions', 'AdMob']} />
            <GezentiCaseStudy t={t} />
            <BuiltWhysCaseStudy t={t} />
          </div>
        </section>

        <section className="services section" id={t.ids.services}>
          <div className="section-heading">
            <p className="kicker">{t.services.kicker}</p>
            <h2>{t.services.title}</h2>
          </div>
          <div className="service-grid">
            {t.services.items.map(({ title, text }) => (
              <article key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <h2 className="answers-title">{t.services.answersTitle}</h2>
          <div className="answer-list">
            {t.services.answers.map(({ question, answer }) => (
              <article key={question}><h3>{question}</h3><p>{answer}</p></article>
            ))}
          </div>
        </section>

        <section className="contact section" id={t.ids.contact}>
          <div className="contact-copy">
            <p className="kicker">{t.contact.kicker}</p>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
          </div>
          <div className="contact-actions">
            <a className="contact-row" href={profileLinks.mail}>
              <span><Mail size={20} /><strong>{t.contact.email}</strong></span>
              <span>destek@takosware.com <ArrowRight size={18} /></span>
            </a>
            <a className="contact-row" href={profileLinks.linkedin} target="_blank" rel="noreferrer">
              <span><Linkedin size={20} /><strong>LinkedIn</strong></span>
              <span>Tarık Çetintürk <ArrowUpRight size={18} /></span>
            </a>
            <a className="contact-row" href={t.cv} target="_blank" rel="noreferrer">
              <span><FileText size={20} /><strong>CV</strong></span>
              <span>{t.contact.downloadPdf} <ArrowUpRight size={18} /></span>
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
        <a href={t.otherLanguage.href} hrefLang={t.otherLanguage.code} lang={t.otherLanguage.code}>{t.otherLanguage.name}</a>
        <a href="#top">{t.footer.backToTop} <ArrowUpRight size={15} /></a>
      </footer>
    </>
  );
}
