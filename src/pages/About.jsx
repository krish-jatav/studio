import { Target, Eye } from 'lucide-react';
import PageHero from '../components/ui/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import StatsBar from '../components/sections/StatsBar.jsx';
import { TEAM, VALUES } from '../data/home.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function About() {
  useDocumentTitle('About Us');
  return (
    <>
      <PageHero title="About Us" text="We are a multidisciplinary studio helping businesses turn ideas into products people love to use." />
      <StatsBar />

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading align="left" title="Our story" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-500">
              <p>AMAYRA STUDIOS started as a two-person design practice with a simple belief: good digital work needs designers and engineers in the same room.</p>
              <p>Today we are a team of more than forty specialists working with startups, institutions and established brands across India and beyond. The belief has not changed.</p>
            </div>
          </Reveal>
          <div className="grid gap-5">
            <Reveal delay={100}>
              <div className="rounded-2xl bg-navy p-7 text-white">
                <Target className="h-8 w-8 text-teal-300" aria-hidden="true" />
                <h3 className="mt-3 text-xl font-bold text-white">Our mission</h3>
                <p className="mt-2 text-navy-100">To make strong digital products accessible to every ambitious business, with honest advice and dependable delivery.</p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="rounded-2xl bg-teal p-7 text-white">
                <Eye className="h-8 w-8" aria-hidden="true" />
                <h3 className="mt-3 text-xl font-bold text-white">Our vision</h3>
                <p className="mt-2 text-teal-50">To be the studio clients call first when the work matters and the result has to last.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-navy-50">
        <div className="container">
          <SectionHeading title="What we stand for" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="h-full rounded-2xl border-t-4 border-orange bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <h3 className="text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-navy-500">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title="Leadership team" text="The people who plan, design and deliver your work." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 100}>
                <div className="group text-center">
                  <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-navy to-teal-700 text-3xl font-extrabold text-white ring-4 ring-transparent transition-all duration-300 group-hover:ring-orange">
                    {m.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{m.name}</h3>
                  <p className="text-navy-400">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner title="Want to work with us?" text="Tell us about your goals and we will suggest the best way to reach them." />
    </>
  );
}
