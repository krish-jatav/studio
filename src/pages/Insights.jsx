import { Search, X } from 'lucide-react';
import PageHero from '../components/ui/PageHero.jsx';
import PostCard from '../components/ui/PostCard.jsx';
import Button from '../components/ui/Button.jsx';
import CTABanner from '../components/ui/CTABanner.jsx';
import { POSTS, POST_CATEGORIES } from '../data/posts.js';
import { useBlogFilter } from '../hooks/useBlogFilter.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { cn } from '../utils/cn.js';

export default function Insights() {
  useDocumentTitle('Insights');
  const { query, setQuery, category, setCategory, results, reset } = useBlogFilter(POSTS);

  return (
    <>
      <PageHero title="Insights" text="Articles and guides on design, development, strategy and growth." />
      <section className="section">
        <div className="container">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <label htmlFor="blog-search" className="sr-only">Search articles</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-300" aria-hidden="true" />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                className="w-full rounded-full border border-navy-100 bg-white py-3 pl-12 pr-10 text-navy placeholder:text-navy-300 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-navy-300 hover:text-navy">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {['All', ...POST_CATEGORIES].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300',
                    category === c ? 'bg-teal text-white shadow-soft' : 'bg-navy-50 text-navy hover:bg-navy-100'
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-8 text-sm text-navy-400" aria-live="polite">
            Showing {results.length} of {POSTS.length} articles
          </p>

          {results.length ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => (
                <div key={p.id} className="animate-fade-in"><PostCard post={p} /></div>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-navy-50 p-12 text-center">
              <h2 className="text-xl font-bold">No articles match your search</h2>
              <p className="mt-2 text-navy-500">Try a different keyword or clear the filters.</p>
              <Button variant="outline" className="mt-6" onClick={reset}>Clear filters</Button>
            </div>
          )}
        </div>
      </section>
      <CTABanner title="Want ideas applied to your business?" />
    </>
  );
}
