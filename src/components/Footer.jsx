
import { Link } from 'react-router';
import { Mail, Phone, MapPin } from 'lucide-react';
import { company } from '../data/content';

function Footer() {
  return (
    <footer className="bg-slate-900 text-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

        {/* Company Information */}
        <div>
          <h2 className="mb-4 text-2xl font-bold">
            <img className="brand-logo" src={`${import.meta.env.BASE_URL}images/logo.jpg`} alt="" width="96" height="64" />{company.name}
          </h2>

          <p className="text-sm leading-7 text-slate-400">
            {company.overview}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 font-semibold">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/clients">Clients</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-5 font-semibold">Contact Information</h3>

          <div className="flex flex-col gap-4 text-sm text-slate-400">

            <p className="flex items-center gap-3">
              <MapPin size={18} />
              {company.address}
            </p>

            <p className="flex items-center gap-3">
              <Phone size={18} />
              {company.phone}
            </p>

            <p className="flex items-center gap-3">
              <Mail size={18} />
              {company.email}
            </p>

          </div>
        </div>

      </div>

      <div className="border-t border-slate-700 px-6 py-6 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} {company.name}.
        All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
