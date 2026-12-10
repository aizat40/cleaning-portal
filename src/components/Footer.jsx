
import { Link } from 'react-router';

import { company } from '../data/content';
import CompanyLogo from './CompanyLogo';

function Footer() {
  return (
    <footer className="bg-slate-900 text-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

        {/* Company Information */}
        <div>
          <div className="footer-logo"><CompanyLogo /></div>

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
            <Link to="/who-we-serve">Who We Serve</Link>
          </div>
        </div>

        {/* Company Details */}
        <div>
          <h3 className="mb-5 font-semibold">Company Details</h3>

          <dl className="flex flex-col gap-4 text-sm text-slate-400">
            <div>
              <dt className="text-slate-300">Established</dt>
              <dd>{company.established}</dd>
            </div>
            <div>
              <dt className="text-slate-300">Registered address</dt>
              <dd>{company.address}</dd>
            </div>
          </dl>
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
