import { Check } from 'lucide-react';
import PageHero from '../components/ui/PageHero.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import Button from '../components/ui/Button.jsx';
import ProcessSteps from '../components/sections/ProcessSteps.jsx';
import { SERVICES } from '../data/services.js';
import { ROUTES } from '../config/routes.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function Services() {
  useDocumentTitle('Services');
  return (
    <>
      <PageHero title="Services" text="From first sketch to long-term growth, we cover every stage of your digital journey." />
      <section className="section">
        <div className="container space-y-8">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id}>
              <article id={s.id} className="grid gap-8 rounded-3xl border border-navy-100 p-7 transition-all duration-300 hover:border-teal hover:shadow-lift md:grid-cols-5 md:p-10">
                <div className="md:col-span-2">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white ${i % 2 ? 'bg-orange' : 'bg-teal'}`}>
                    <s.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-2xl font-extrabold">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-navy-500">{s.summary}</p>
                  <Button to={ROUTES.contact} variant="outline" className="mt-6">Discuss this service</Button>
                </div>
                <ul className="grid content-center gap-3 sm:grid-cols-2 md:col-span-3">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 rounded-xl bg-navy-50 p-4 font-medium text-navy">
                      <Check className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />{f}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <ProcessSteps />
      <CTABanner />
    </>
  );
}
