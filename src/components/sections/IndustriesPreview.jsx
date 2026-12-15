import { Link } from 'react-router-dom';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import { INDUSTRIES } from '../../data/industries.js';
import { ROUTES } from '../../config/routes.js';

export default function IndustriesPreview() {
  return (
    <section className="section bg-navy">
      <div className="container">
        <SectionHeading light title="Industries we serve" text="Deep sector knowledge means fewer surprises and faster results." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.id} delay={(i % 3) * 100}>
              <Link
                to={ROUTES.industries}
                className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal hover:bg-white/10"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal/20 text-teal-300 transition-colors group-hover:bg-teal group-hover:text-white">
                  <ind.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-semibold text-white">{ind.title}</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button to={ROUTES.industries} variant="light">See all industries</Button>
        </div>
      </div>
    </section>
  );
}
