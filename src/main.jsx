import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Global styles (optional, if you use them)
import './index.css'; // If you have this file, keep it
import '@fortawesome/fontawesome-free/css/all.min.css'; // Font Awesome

const root = document.getElementById('root');

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
