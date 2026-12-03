import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './state/AppContext.jsx';
import AppRoutes from './App.jsx';
import { applyPrefs, unlockAudio } from './lib/ui.js';
import './styles/app.css';

applyPrefs();
// phones only allow sound after a tap, so unlock it on the first touch
document.addEventListener('pointerdown', unlockAudio, { passive: true });

/* Clean URLs (/datacareers/quiz). GitHub Pages has no server-side routing, so the build
   also writes 404.html, a copy of index.html: a refresh or a shared deep link loads the app,
   and the router shows the right screen. */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={basename}>
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  </BrowserRouter>
);
