import React from 'react';
import { LanguageSwitch } from './LanguageSwitch.jsx';
import { en } from './seo.js';

export function EnglishPage() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="/en/" aria-label="Takosware home page">
          <img className="takosware-mark brand-mark" src="/assets/takosware-mark-white.png" alt="" />
          <span><strong>Takosware</strong><small>Tarık Çetintürk</small></span>
        </a>
        <LanguageSwitch current="en" />
      </header>
      <main className="simple-page section">
        <h1>{en.heading}</h1>
        <p className="lead">{en.lead}</p>
        <section className="services" id="services">
          <h2>What I build</h2>
          <div className="service-grid">
            {en.services.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>
        <section className="services" id="projects">
          <h2>Selected products</h2>
          <div className="service-grid">
            {en.projects.map(([title, href, text]) => <article key={title}><h3><a href={href}>{title}</a></h3><p>{text}</p></article>)}
          </div>
        </section>
        <section className="services" id="contact">
          <h2>Contact</h2>
          <div className="service-grid">
            <article><h3>Email</h3><p><a href="mailto:destek@takosware.com">destek@takosware.com</a></p></article>
            <article><h3>Profiles</h3><p><a href="https://www.linkedin.com/in/tarik-cetint%C3%BCrk/">LinkedIn</a> · <a href="https://github.com/taopato">GitHub</a> · <a href="/cv/tarik-cetinturk-cv-en.pdf?v=1">CV (PDF)</a></p></article>
          </div>
        </section>
      </main>
      <footer><p className="footer-brand">© Takosware · Tarık Çetintürk</p><a href="/?lang=tr" hrefLang="tr" lang="tr">Türkçe</a></footer>
    </>
  );
}
