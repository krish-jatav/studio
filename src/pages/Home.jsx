import HeroSection from '../components/sections/HeroSection.jsx';
import StatsBar from '../components/sections/StatsBar.jsx';
import ServicesPreview from '../components/sections/ServicesPreview.jsx';
import WhyUs from '../components/sections/WhyUs.jsx';
import ProcessSteps from '../components/sections/ProcessSteps.jsx';
import IndustriesPreview from '../components/sections/IndustriesPreview.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import LatestInsights from '../components/sections/LatestInsights.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function Home() {
  useDocumentTitle('');
  return (
    <>
      <HeroSection />
      {/* <StatsBar /> */}
      <ServicesPreview />
      <WhyUs />
      <ProcessSteps />
      <IndustriesPreview />
      <Testimonials />
      <LatestInsights />
      <CTABanner />
    </>
  );
}
