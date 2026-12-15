import SectionHeading from '../ui/SectionHeading.jsx';
import ServiceCard from '../ui/ServiceCard.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import { SERVICES } from '../../data/services.js';
import { ROUTES } from '../../config/routes.js';

export default function ServicesPreview() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading title="What we do" text="Everything you need to launch, grow and maintain a strong digital presence." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 100}>
              <ServiceCard icon={s.icon} title={s.title} summary={s.summary} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button to={ROUTES.services} variant="outline">View all services</Button>
        </div>
      </div>
    </section>
  );
}
