import SectionHeading from '../ui/SectionHeading.jsx';
import PostCard from '../ui/PostCard.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import { POSTS } from '../../data/posts.js';
import { ROUTES } from '../../config/routes.js';

export default function LatestInsights() {
  const latest = [...POSTS].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
  return (
    <section className="section bg-navy-50">
      <div className="container">
        <SectionHeading title="Latest insights" text="Practical ideas on design, development and growth from our team." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {latest.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}><PostCard post={p} /></Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button to={ROUTES.insights} variant="outline">Read all insights</Button>
        </div>
      </div>
    </section>
  );
}
