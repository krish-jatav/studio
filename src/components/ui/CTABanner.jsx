import { ArrowRight } from 'lucide-react';
import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import { ROUTES } from '../../config/routes.js';

export default function CTABanner({
  title = 'Have a project in mind?',
  text = 'Tell us what you are building. We will reply within one business day with next steps.',
}) {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center md:px-16">
            <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-teal/25 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-orange/20 blur-3xl" aria-hidden="true" />
            <h2 className="relative text-3xl font-extrabold text-white md:text-4xl">{title}</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-navy-100">{text}</p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to={ROUTES.contact} size="lg">Start a project <ArrowRight className="h-5 w-5" aria-hidden="true" /></Button>
              <Button to={ROUTES.services} variant="light" size="lg">Explore services</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
