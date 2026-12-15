import PageHero from '../components/ui/PageHero.jsx';
import Button from '../components/ui/Button.jsx';
import { ROUTES } from '../config/routes.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <>
      <PageHero title="Page not found" text="The page you are looking for has moved or does not exist." />
      <section className="section">
        <div className="container text-center">
          <Button to={ROUTES.home} size="lg">Back to home</Button>
        </div>
      </section>
    </>
  );
}
