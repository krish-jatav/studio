import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedinIn, FaInstagram, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import Logo from '../ui/Logo.jsx';
import { NAV_LINKS } from '../../data/navigation.js';
import { SERVICES } from '../../data/services.js';
import { SITE } from '../../config/site.js';
import { ROUTES } from '../../config/routes.js';

const SOCIALS = [
  { label: 'LinkedIn', icon: FaLinkedinIn, href: 'https://linkedin.com' },
  { label: 'X', icon: FaXTwitter, href: 'https://x.com' },
  { label: 'Instagram', icon: FaInstagram, href: 'https://instagram.com' },
  { label: 'GitHub', icon: FaGithub, href: 'https://github.com' },
];

const linkCls = 'text-navy-200 transition-colors hover:text-teal-300';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs leading-relaxed">{SITE.tagline}</p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">Company</h3>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">Services</h3>
          <ul className="space-y-2.5">
            {SERVICES.map((s) => (
              <li key={s.id}><Link to={ROUTES.services} className={linkCls}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-base font-bold text-white">Contact</h3>
          <ul className="space-y-3">
            <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" /><a href={`mailto:${SITE.email}`} className={linkCls}>{SITE.email}</a></li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" /><a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className={linkCls}>{SITE.phone}</a></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" /><span>{SITE.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-sm sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Built with React, Vite and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
