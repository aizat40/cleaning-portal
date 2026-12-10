
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import App from './App.jsx';
import PageLoader from './components/PageLoader';
import { heroSlides } from './data/heroSlides';
import { MOTION } from './utils/animationConfig';
import { photoUrl } from './utils/images';
import 'lenis/dist/lenis.css';
import './styles/global.css';
import './styles/redesign.css';
import './styles/animation.css';
import './styles/slideshows.css';

function prepareInitialPage() {
  const homePath = new URL(import.meta.env.BASE_URL, location.origin).pathname;
  if (location.pathname !== homePath) return Promise.resolve();

  return new Promise(resolve => {
    const image = new Image();
    const settle = () => {
      clearTimeout(deadline);
      image.onload = image.onerror = null;
      resolve();
    };
    const deadline = setTimeout(settle, MOTION.loader.imageDeadlineMs);
    image.fetchPriority = 'high';
    image.onload = image.onerror = settle;
    image.src = photoUrl(heroSlides[0].image);
    if (image.complete) settle();
  });
}

prepareInitialPage().then(() => createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <PageLoader />
    </BrowserRouter>
  </StrictMode>
));
