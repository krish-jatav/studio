import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import FormField from '../ui/FormField.jsx';
import Button from '../ui/Button.jsx';
import { useContactForm } from '../../hooks/useContactForm.js';
import { SERVICE_OPTIONS } from '../../utils/validators.js';

export default function ContactForm() {
  const { values, errors, status, handleChange, handleBlur, handleSubmit, reset } = useContactForm();

  if (status === 'success') {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-teal-50 p-10 text-center animate-fade-in" role="status">
        <CheckCircle2 className="h-14 w-14 text-teal" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-extrabold">Message sent</h2>
        <p className="mt-2 max-w-sm text-navy-500">Thanks, {values.name.split(' ')[0]}. We will reply to {values.email} within one business day.</p>
        <Button variant="outline" className="mt-6" onClick={reset}>Send another message</Button>
      </div>
    );
  }

  const bind = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange, onBlur: handleBlur });

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" placeholder="Your name" autoComplete="name" {...bind('name')} />
        <FormField label="Email" type="email" placeholder="name@company.com" autoComplete="email" {...bind('email')} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Phone" optional type="tel" placeholder="+91 98765 43210" autoComplete="tel" {...bind('phone')} />
        <FormField label="Service needed" as="select" {...bind('service')}>
          <option value="">Choose a service</option>
          {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </FormField>
      </div>
      <FormField label="Project details" as="textarea" placeholder="What are you building, and what does success look like?" {...bind('message')} />
      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending...</>) : (<>Send message <Send className="h-5 w-5" aria-hidden="true" /></>)}
      </Button>
    </form>
  );
}
