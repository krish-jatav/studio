import { cn } from '../../utils/cn.js';

export default function SectionHeading({ title, text, align = 'center', light = false, className }) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      <h2 className={cn('text-3xl font-extrabold tracking-tight md:text-4xl', light && 'text-white')}>{title}</h2>
      {text && <p className={cn('mt-4 text-lg leading-relaxed', light ? 'text-navy-100' : 'text-navy-500')}>{text}</p>}
    </div>
  );
}
