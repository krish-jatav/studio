import { Clock } from 'lucide-react';
import { formatDate } from '../../utils/formatDate.js';

const TONES = {
  Design: 'bg-orange-50 text-orange-700',
  Development: 'bg-teal-50 text-teal-700',
  Strategy: 'bg-navy-50 text-navy-600',
  Marketing: 'bg-orange-100 text-orange-800',
  Technology: 'bg-teal-100 text-teal-800',
};

export default function PostCard({ post }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="h-2 bg-gradient-to-r from-teal via-teal-300 to-orange transition-all duration-500 group-hover:h-3" aria-hidden="true" />
      <div className="flex flex-1 flex-col p-6">
        <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${TONES[post.category] ?? TONES.Strategy}`}>{post.category}</span>
        <h3 className="mt-4 text-lg font-bold leading-snug transition-colors group-hover:text-teal-600">{post.title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-navy-500">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-navy-50 pt-4 text-sm text-navy-400">
          <span>{post.author} &middot; {formatDate(post.date)}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden="true" />{post.readTime} min</span>
        </div>
      </div>
    </article>
  );
}
