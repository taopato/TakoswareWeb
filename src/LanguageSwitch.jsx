import React from 'react';

const languages = [
  ['tr', 'TR', 'Türkçe', '/?lang=tr'],
  ['en', 'EN', 'English', '/en/?lang=en'],
];

export function LanguageSwitch({ current }) {
  return (
    <div className="language-switch" role="group" aria-label={current === 'tr' ? 'Dil seçimi' : 'Language'}>
      {languages.map(([code, short, name, href]) => (
        <a
          key={code}
          href={href}
          hrefLang={code}
          lang={code}
          aria-label={`${short} – ${name}`}
          aria-current={code === current ? 'true' : undefined}
        >
          {short}
        </a>
      ))}
    </div>
  );
}
