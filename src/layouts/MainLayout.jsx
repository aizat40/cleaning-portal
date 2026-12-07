
import { Outlet, useLocation } from 'react-router';
import { useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MotionEffects from '../components/MotionEffects';

const titles = { '/': 'Home', '/about': 'About Us', '/services': 'Services', '/projects': 'Projects', '/who-we-serve': 'Who We Serve' };

function MainLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  useEffect(() => {
    document.title = `${titles[pathname] || 'Page not found'} | Company`;
    mainRef.current?.focus();
  }, [pathname]);
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />

      <main id="main-content" tabIndex={-1} ref={mainRef}>
        <Outlet />
      </main>

      <Footer />
      <MotionEffects pathname={pathname} mainRef={mainRef} />
    </>
  );
}

export default MainLayout;
