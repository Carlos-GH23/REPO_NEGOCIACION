import React from 'react';
import ReactDOM from 'react-dom/client';
import AppNegociacion from './AppNegociacion';
import './index.css';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppNegociacion />
  </React.StrictMode>
);
