import { cn } from '../../utils/cn.js';

const control =
  'w-full rounded-lg border bg-white px-4 py-3 text-navy placeholder:text-navy-300 transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30';

export default function FormField({ label, name, error, optional, as = 'input', children, ...props }) {
  const id = `field-${name}`;
  const common = {
    id,
    name,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    className: cn(control, error ? 'border-red-500' : 'border-navy-100'),
    ...props,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label} {optional && <span className="font-normal text-navy-400">(optional)</span>}
      </label>
      {as === 'textarea' && <textarea rows={5} {...common} />}
      {as === 'select' && <select {...common}>{children}</select>}
      {as === 'input' && <input {...common} />}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
