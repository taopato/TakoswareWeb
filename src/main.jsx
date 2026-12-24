import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
const lang = window.location.pathname.startsWith('/en') ? 'en' : 'tr';
const app = <React.StrictMode><App lang={lang} /></React.StrictMode>;

// Yayındaki sayfa build sırasında HTML'e basılır; geliştirme sunucusunda kök boştur.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
