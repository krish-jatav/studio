import { useMemo, useState } from 'react';

export function useBlogFilter(posts) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const inCategory = category === 'All' || p.category === category;
      const inQuery = !q || `${p.title} ${p.excerpt} ${p.author}`.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [posts, query, category]);

  const reset = () => {
    setQuery('');
    setCategory('All');
  };

  return { query, setQuery, category, setCategory, results, reset };
}
