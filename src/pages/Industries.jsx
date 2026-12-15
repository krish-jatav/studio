import { Check } from 'lucide-react';
import PageHero from '../components/ui/PageHero.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import { INDUSTRIES } from '../data/industries.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function Industries() {
  useDocumentTitle('Industries');
  return (
    <>
      <PageHero title="Industries" text="Every sector has its own rules, users and risks. We bring the context that speeds up good decisions." />
      <section className="section">
        <div className="container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.id} delay={(i % 3) * 100}>
              <article className="group h-full rounded-2xl border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange hover:shadow-lift">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-teal-300 transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                  <ind.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-bold">{ind.title}</h2>
                <p className="mt-2 leading-relaxed text-navy-500">{ind.text}</p>
                <ul className="mt-5 space-y-2">
                  {ind.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm font-medium text-navy">
                      <Check className="h-4 w-4 text-teal" aria-hidden="true" />{p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CTABanner title="Do not see your industry?" text="We work across many more sectors. Tell us about your business and we will tell you honestly if we are a fit." />
    </>
  );
}
