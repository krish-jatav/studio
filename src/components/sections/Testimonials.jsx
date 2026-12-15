import { Quote } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { TESTIMONIALS } from '../../data/home.js';

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading title="Clients who grew with us" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl bg-navy-50 p-7 transition-shadow duration-300 hover:shadow-soft">
                <Quote className="h-8 w-8 text-orange" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 leading-relaxed text-navy-700">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy font-bold text-white">{t.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}</span>
                  <span>
                    <span className="block font-bold text-navy">{t.name}</span>
                    <span className="block text-sm text-navy-400">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
