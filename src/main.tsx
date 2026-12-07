import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { getLenis } from './utils/scrollEffects';
import { ClientAppShell, preloadRouteForPath } from './routes/ClientRoutes';
import './styles/tokens.css';
import './styles/global.css';

const ClientScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
};

async function mountClientApp() {
  await preloadRouteForPath(window.location.pathname);

  const rootEl = document.getElementById('root')!;
  const tree = (
    <React.StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ClientAppShell scrollToTopNode={<ClientScrollToTop />} />
      </BrowserRouter>
    </React.StrictMode>
  );

  if (rootEl.hasChildNodes() && !rootEl.innerHTML.startsWith('<!--app-html-->')) {
    ReactDOM.hydrateRoot(rootEl, tree);
  } else {
    ReactDOM.createRoot(rootEl).render(tree);
  }
}

void mountClientApp();
