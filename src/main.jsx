import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

// Global fetch interceptor to automatically attach JWT tokens to Vyapar API requests only
const originalFetch = window.fetch;
const shouldAttachAuth = (input) => {
  const urlStr = typeof input === 'string' ? input : (input && input.url) || '';
  if (!urlStr) return false;
  if (urlStr.startsWith('/')) return true;
  try {
    const parsed = new URL(urlStr, window.location.origin);
    return (
      parsed.origin === window.location.origin ||
      parsed.origin === 'http://localhost:5000' ||
      parsed.origin === 'https://vyapar-backend-files.onrender.com'
    );
  } catch {
    return false;
  }
};

window.fetch = async (url, options = {}) => {
  const token = localStorage.getItem('vyapar_token');
  if (token && shouldAttachAuth(url)) {
    const headers = options.headers instanceof Headers
      ? Object.fromEntries(options.headers.entries())
      : { ...options.headers };
    options = {
      ...options,
      headers: {
        ...headers,
        'Authorization': `Bearer ${token}`
      }
    };
  }
  return originalFetch(url, options);
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
