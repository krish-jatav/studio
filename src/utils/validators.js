const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,16}$/;

export const SERVICE_OPTIONS = [
  'Web Development',
  'Brand and UI Design',
  'Digital Marketing',
  'Data and Analytics',
  'Cloud and DevOps',
  'Security and Compliance',
  'Something else',
];

export const validateField = (name, value) => {
  const v = String(value ?? '').trim();
  switch (name) {
    case 'name':
      if (!v) return 'Enter your full name.';
      if (v.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!v) return 'Enter your email address.';
      if (!EMAIL.test(v)) return 'Enter a valid email, like name@company.com.';
      return '';
    case 'phone':
      if (v && !PHONE.test(v)) return 'Use digits, spaces, + or - (7 to 16 characters).';
      return '';
    case 'service':
      return v ? '' : 'Choose the service you need.';
    case 'message':
      if (!v) return 'Tell us a little about your project.';
      if (v.length < 20) return `Add ${20 - v.length} more characters so we can help properly.`;
      if (v.length > 1000) return 'Keep your message under 1000 characters.';
      return '';
    default:
      return '';
  }
};

export const validateContact = (values) => {
  const errors = {};
  Object.keys(values).forEach((key) => {
    const msg = validateField(key, values[key]);
    if (msg) errors[key] = msg;
  });
  return errors;
};
