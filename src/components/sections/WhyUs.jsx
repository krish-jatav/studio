import { Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import { REASONS } from '../../data/home.js';
import { ROUTES } from '../../config/routes.js';

export default function WhyUs() {
  return (
    <section className="section bg-navy-50">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading align="left" title="A partner, not just a vendor" text="We work as an extension of your team. You get senior attention, clear communication and results you can measure." />
          <ul className="mt-8 space-y-4">
            {REASONS.map((r) => (
              <li key={r} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-white"><Check className="h-4 w-4" aria-hidden="true" /></span>
                <span className="font-medium text-navy">{r}</span>
              </li>
            ))}
          </ul>
          <Button to={ROUTES.about} className="mt-9">About our studio</Button>
        </Reveal>
        <Reveal delay={150}>
          <div className="grid grid-cols-2 gap-4" aria-hidden="true">
            <div className="rounded-2xl bg-navy p-6 text-white transition-transform duration-300 hover:-translate-y-1">
              <p className="text-4xl font-extrabold text-teal-300">3x</p>
              <p className="mt-2 text-sm text-navy-100">Average growth in qualified leads after relaunch</p>
            </div>
            <div className="mt-8 rounded-2xl bg-orange p-6 text-white transition-transform duration-300 hover:-translate-y-1">
              <p className="text-4xl font-extrabold">10 wks</p>
              <p className="mt-2 text-sm text-orange-50">Typical time from kickoff to launch</p>
            </div>
            <div className="-mt-8 rounded-2xl bg-teal p-6 text-white transition-transform duration-300 hover:-translate-y-1">
              <p className="text-4xl font-extrabold">95+</p>
              <p className="mt-2 text-sm text-teal-50">Lighthouse performance on delivered sites</p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white p-6 transition-transform duration-300 hover:-translate-y-1">
              <p className="text-4xl font-extrabold text-navy">24h</p>
              <p className="mt-2 text-sm text-navy-500">Response time on every enquiry</p>
            </div>
          </div>
        </Reveal>
        {/* Home */}
      </div>
    </section>
  );
}
