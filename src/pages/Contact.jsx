import PageHero from '../components/ui/PageHero.jsx';
import ContactForm from '../components/sections/ContactForm.jsx';
import ContactInfo from '../components/sections/ContactInfo.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function Contact() {
  useDocumentTitle('Contact Us');
  return (
    <>
      <PageHero title="Contact Us" text="Share a few details and we will reply within one business day." />
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3"><ContactForm /></div>
          <div className="lg:col-span-2"><ContactInfo /></div>
        </div>
      </section>
    </>
  );
}
