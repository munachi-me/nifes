import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './styles.css';
import App from './App.jsx';

const rootElement = document.getElementById('root');
const tree = <React.StrictMode><App /></React.StrictMode>;

const normalizePath = (path = '/') => `${path.replace(/\/+$/, '') || ''}/`;
const prerenderedPath = document.documentElement.dataset.prerenderedPath;
const canHydrate = prerenderedPath && normalizePath(prerenderedPath) === normalizePath(window.location.pathname);

if (rootElement.hasChildNodes() && canHydrate) {
  hydrateRoot(rootElement, tree);
} else {
  rootElement.replaceChildren();
  createRoot(rootElement).render(tree);
}
