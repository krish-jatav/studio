import Reveal from '../ui/Reveal.jsx';
import { STATS } from '../../data/home.js';

export default function StatsBar() {
  return (
    <section className="container relative z-10 -mt-10">
      <Reveal>
        <dl className="grid grid-cols-2 gap-6 rounded-2xl bg-white p-8 shadow-lift lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="order-2 mt-1 text-sm font-medium text-navy-400">{s.label}</dt>
              <dd className="text-3xl font-extrabold text-teal md:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
