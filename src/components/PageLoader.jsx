import { useLayoutEffect } from 'react';

// The static shell is already paintable while the JS bundle is in flight.
// Release it only once React commits the initial route.
export default function PageLoader() {
  useLayoutEffect(() => {
    document.dispatchEvent(new Event('aimr:ready'));
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, []);
  return null;
}
