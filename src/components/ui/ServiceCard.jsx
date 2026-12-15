import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../../config/routes.js';

export default function ServiceCard({ icon: Icon, title, summary }) {
  return (
    <Link
      to={ROUTES.services}
      className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal hover:shadow-lift"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-navy-500">{summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
        Learn more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
