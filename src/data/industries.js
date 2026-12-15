import { Landmark, HeartPulse, ShoppingCart, GraduationCap, Factory, Plane } from 'lucide-react';

export const INDUSTRIES = [
  { id: 'finance', icon: Landmark, title: 'Finance and Fintech', text: 'Secure onboarding, dashboards and payment flows that meet regulatory needs.', points: ['KYC and onboarding flows', 'Customer portals', 'Reporting dashboards'] },
  { id: 'health', icon: HeartPulse, title: 'Healthcare', text: 'Patient-friendly booking, records access and clinic operations tools.', points: ['Appointment systems', 'Patient portals', 'Privacy-first data handling'] },
  { id: 'retail', icon: ShoppingCart, title: 'Retail and E-commerce', text: 'Storefronts and catalog tools built for conversion and repeat purchases.', points: ['Custom storefronts', 'Inventory sync', 'Loyalty and retention'] },
  { id: 'education', icon: GraduationCap, title: 'Education', text: 'Learning platforms and admissions experiences for institutions and edtech teams.', points: ['Learning platforms', 'Admissions portals', 'Content delivery'] },
  { id: 'manufacturing', icon: Factory, title: 'Manufacturing', text: 'Internal tools that connect the shop floor, supply chain and sales teams.', points: ['Order tracking', 'Supplier portals', 'Production analytics'] },
  { id: 'travel', icon: Plane, title: 'Travel and Hospitality', text: 'Booking journeys and guest experiences that work well on every device.', points: ['Booking engines', 'Guest apps', 'Review and loyalty tools'] },
];
