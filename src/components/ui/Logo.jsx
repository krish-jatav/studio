import { Link } from 'react-router-dom';
import { ROUTES } from '../../config/routes.js';
import { cn } from '../../utils/cn.js';

export default function Logo({ light = false }) {
  return (
    <Link to={ROUTES.home} className="flex items-center gap-2.5" aria-label="AMAYRA STUDIOS home">
     <img src="finalLogo2.png" alt="" />
      <span className={cn('text-lg font-extrabold tracking-wide', light ? 'text-white' : 'text-navy')}>
        AMAYRA <span className="text-teal">STUDIOS</span>
      </span>
    </Link>
  );
}
