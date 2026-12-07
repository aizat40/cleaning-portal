
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu, X } from 'lucide-react';
import { company } from '../data/content';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Clients', path: '/clients' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Company Logo */}
        <Link to="/" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-slate-900">
          <img className="brand-logo" src={`${import.meta.env.BASE_URL}images/logo.jpg`} alt="" width="96" height="64" />{company.name}
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-blue-600'
                    : 'text-slate-700 hover:text-blue-600'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/contact"
            className={({ isActive }) => `rounded-md px-5 py-3 text-sm font-semibold text-white transition ${isActive ? 'bg-blue-800' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            Contact Us
                      </NavLink>

        </nav>

        {/* Mobile Menu Button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex min-h-11 min-w-11 items-center justify-center text-slate-800 md:hidden"
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <nav aria-label="Mobile navigation" id="mobile-navigation" hidden={!isOpen} className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">

          <div className="flex flex-col gap-4">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center font-medium ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-slate-700'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <NavLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-center font-semibold text-white ${isActive ? 'bg-blue-800' : 'bg-blue-600'}`}
            >
              Contact Us
                        </NavLink>

          </div>

      </nav>

    </header>
  );
}

export default Navbar;
