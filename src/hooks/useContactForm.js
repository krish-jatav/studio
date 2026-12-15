import { useState } from 'react';
import { validateContact, validateField } from '../utils/validators.js';

const INITIAL = { name: '', email: '', phone: '', service: '', message: '' };

export function useContactForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, service: true, message: true });
    if (Object.keys(found).length) return;

    setStatus('sending');
    // Replace with a real API call (e.g. fetch('/api/contact', ...)).
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus('success');
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  return { values, errors, status, handleChange, handleBlur, handleSubmit, reset };
}
