import React from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { App } from './App.jsx';
import { EnglishPage } from './EnglishPage.jsx';

export { en, schemaFor } from './seo.js';
export const renderTurkish = () => renderToString(<React.StrictMode><App /></React.StrictMode>);
export const renderEnglish = () => renderToStaticMarkup(<EnglishPage />);
