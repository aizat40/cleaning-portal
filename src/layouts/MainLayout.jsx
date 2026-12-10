import { Outlet, useLocation, useNavigate, useNavigationType } from 'react-router';
import { useLayoutEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MotionEffects from '../components/MotionEffects';
import CustomCursor from '../components/CustomCursor';
import { findAnchor, scrollPage, startSmoothScroll } from '../utils/scroll';

const titles = { '/': 'Home', '/about': 'About Us', '/services': 'Services', '/projects': 'Projects', '/who-we-serve': 'Who We Serve' };

function MainLayout() {
  const { pathname, hash, key } = useLocation();
  const action = useNavigationType();
  const navigate = useNavigate();
  const mainRef = useRef(null);
  const positions = useRef(new Map());

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const stop = startSmoothScroll();
    return () => {
      stop();
      history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    document.title = `${titles[pathname] || 'Page not found'} | AIMR DEVELOPMENT SDN BHD`;
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  useLayoutEffect(() => {
    const saved = action === 'POP' ? positions.current.get(key) : undefined;
    const anchor = findAnchor(hash);
    if (saved !== undefined) scrollPage(saved, { immediate: true });
    else if (anchor) {
      anchor.focus({ preventScroll: true });
      scrollPage(anchor, { immediate: action === 'POP' });
    } else scrollPage(0, { immediate: true });

    const remember = () => {
      // Ignore clamping caused by the next route's shorter document.
      if ((history.state?.key ?? 'default') === key) positions.current.set(key, window.scrollY);
    };
    remember();
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [action, hash, key, pathname]);

  function followAnchor(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    const anchor = link && findAnchor(link.hash);
    if (!anchor) return;
    event.preventDefault();
    if (link.hash === hash) {
      anchor.focus({ preventScroll: true });
      scrollPage(anchor);
    } else navigate(link.hash);
  }

  return (
    <div onClick={followAnchor}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />

      <main id="main-content" tabIndex={-1} ref={mainRef}>
        <div className="route-content" key={pathname}>
          <Outlet />
        </div>
      </main>

      <Footer />
      <MotionEffects />
      <CustomCursor />
    </div>
  );
}

export default MainLayout;
