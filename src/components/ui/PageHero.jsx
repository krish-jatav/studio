import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ROUTES } from '../../config/routes.js';

export default function PageHero({ title, text }) {
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-orange/10 blur-3xl" aria-hidden="true" />
      <div className="container relative">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-sm text-navy-200">
          <Link to={ROUTES.home} className="transition-colors hover:text-white">Home</Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="text-teal-300">{title}</span>
        </nav>
        <h1 className="max-w-3xl animate-fade-up text-4xl font-extrabold tracking-tight text-white md:text-5xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl animate-fade-up text-lg leading-relaxed text-navy-100 [animation-delay:120ms]">{text}</p>}
      </div>
    </section>
  );
}
