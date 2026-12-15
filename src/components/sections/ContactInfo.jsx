import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { SITE } from '../../config/site.js';

const items = [
  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: 'Phone', value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Studio', value: SITE.address },
  { icon: Clock, label: 'Hours', value: SITE.hours },
];

export default function ContactInfo() {
  return (
    <ul className="space-y-4">
      {items.map(({ icon: Icon, label, value, href }) => (
        <li key={label} className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 transition-all duration-300 hover:border-teal hover:shadow-soft">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal"><Icon className="h-5 w-5" aria-hidden="true" /></span>
          <div>
            <p className="text-sm font-semibold text-navy-400">{label}</p>
            {href ? <a href={href} className="font-semibold text-navy hover:text-teal">{value}</a> : <p className="font-semibold text-navy">{value}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
