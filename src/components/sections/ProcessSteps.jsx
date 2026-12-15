import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { PROCESS } from '../../data/home.js';

export default function ProcessSteps() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading title="How we work" text="A simple four-step process that keeps projects moving and everyone aligned." />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <li className="relative h-full rounded-2xl border border-navy-100 p-6 transition-all duration-300 hover:border-orange hover:shadow-soft">
                <span className="absolute right-5 top-4 text-5xl font-extrabold text-navy-50">{i + 1}</span>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange">
                  <p.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold">{p.title}</h3>
                <p className="relative mt-2 leading-relaxed text-navy-500">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
