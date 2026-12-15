import { Code2, Palette, Megaphone, BarChart3, Cloud, ShieldCheck } from 'lucide-react';

export const SERVICES = [
  {
    id: 'web',
    icon: Code2,
    title: 'Web Development',
    summary: 'Fast, accessible websites and web apps built to scale with your business.',
    features: ['React and Node.js builds', 'Headless CMS integration', 'Performance and SEO tuning', 'Ongoing maintenance'],
  },
  {
    id: 'design',
    icon: Palette,
    title: 'Brand and UI Design',
    summary: 'Identity systems and interfaces that make your product easy to trust and use.',
    features: ['Brand identity and guidelines', 'Product and UX design', 'Design systems', 'Prototyping and testing'],
  },
  {
    id: 'marketing',
    icon: Megaphone,
    title: 'Digital Marketing',
    summary: 'Campaigns tied to revenue, not vanity metrics, across search, social and email.',
    features: ['SEO and content strategy', 'Paid media management', 'Email and lifecycle', 'Social media'],
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Data and Analytics',
    summary: 'Dashboards and reporting that show what is working and what to do next.',
    features: ['Tracking and event setup', 'Custom dashboards', 'Conversion analysis', 'Forecasting'],
  },
  {
    id: 'cloud',
    icon: Cloud,
    title: 'Cloud and DevOps',
    summary: 'Reliable infrastructure, automated releases and costs you can predict.',
    features: ['Cloud migration', 'CI/CD pipelines', 'Monitoring and alerts', 'Cost optimization'],
  },
  {
    id: 'security',
    icon: ShieldCheck,
    title: 'Security and Compliance',
    summary: 'Practical safeguards that protect customer data and keep audits painless.',
    features: ['Security reviews', 'Access and identity setup', 'Compliance readiness', 'Incident planning'],
  },
];
