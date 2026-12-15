import { useReveal } from '../../hooks/useReveal.js';
import { cn } from '../../utils/cn.js';

export default function Reveal({ children, delay = 0, className }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn('transition-all duration-700 ease-out', shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0', className)}
    >
      {children}
    </div>
  );
}
