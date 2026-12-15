import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn.js';

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60';

const variants = {
  primary: 'bg-orange text-white hover:bg-orange-600 hover:shadow-lift',
  teal: 'bg-teal text-white hover:bg-teal-600 hover:shadow-lift',
  outline: 'border-2 border-navy text-navy hover:bg-navy hover:text-white',
  light: 'border-2 border-white/40 text-white hover:border-white hover:bg-white hover:text-navy',
};

const sizes = { md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' };

export default function Button({ to, href, variant = 'primary', size = 'md', className, children, ...props }) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>;
  if (href) return <a href={href} className={classes} {...props}>{children}</a>;
  return <button className={classes} {...props}>{children}</button>;
}
