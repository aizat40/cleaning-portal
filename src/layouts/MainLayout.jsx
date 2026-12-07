
import { Outlet, useLocation } from 'react-router';
import { useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const titles = { '/': 'Home', '/about': 'About Us', '/services': 'Services', '/projects': 'Projects', '/clients': 'Clients', '/contact': 'Contact Us' };

function MainLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  useEffect(() => {
    document.title = `${titles[pathname] || 'Page not found'} | Company`;
    mainRef.current?.focus();
  }, [pathname]);
  useEffect(() => {
    const elements = mainRef.current?.querySelectorAll('.reveal') || [];
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(element => { element.classList.add('reveal-ready'); observer.observe(element); });
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />

      <main id="main-content" tabIndex={-1} ref={mainRef}>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;
