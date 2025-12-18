
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const rootElement = document.getElementById('root');

if (rootElement) {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (err) {
    console.error("Error crítico de inicialización:", err);
    rootElement.innerHTML = `
      <div style="height:100vh; background:#030712; color:#22c55e; display:flex; flex-direction:column; align-items:center; justify-content:center; font-family:sans-serif; text-align:center; padding:20px;">
        <h1 style="font-size:2rem; margin-bottom:10px;">TALKIE-RJ</h1>
        <p style="color:white; opacity:0.6; margin-bottom:20px;">Error al cargar los módulos de radio.</p>
        <button onclick="window.location.reload(true)" style="background:#22c55e; color:black; border:none; padding:12px 24px; border-radius:8px; font-weight:bold; cursor:pointer;">REINTENTAR CONEXIÓN</button>
      </div>
    `;
  }
}
