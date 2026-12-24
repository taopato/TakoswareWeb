import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

export { en, schemaFor } from './seo.js';
export const render = (lang) => renderToString(<React.StrictMode><App lang={lang} /></React.StrictMode>);
