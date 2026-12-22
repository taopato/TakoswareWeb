import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
const app = <React.StrictMode><App /></React.StrictMode>;

// Yayındaki sayfa build sırasında HTML'e basılır; geliştirme sunucusunda kök boştur.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
