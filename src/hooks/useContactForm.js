import { useState, useCallback } from 'react';
import { submitContactForm } from '../services/api';

const INITIAL_VALUES = { name: '', email: '', subject: '', message: '', category: '' };
const INITIAL_ERRORS = { name: '', email: '', subject: '', message: '', category: '' };

const validate = (values) => {
  const errors = { ...INITIAL_ERRORS };
  let isValid = true;

  if (!values.name.trim()) {
    errors.name = 'Full name is required.';
    isValid = false;
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
    isValid = false;
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
    isValid = false;
  }

  if (!values.category) {
    errors.category = 'Please select a category.';
    isValid = false;
  }

  if (!values.subject.trim()) {
    errors.subject = 'Subject is required.';
    isValid = false;
  } else if (values.subject.trim().length < 5) {
    errors.subject = 'Subject must be at least 5 characters.';
    isValid = false;
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required.';
    isValid = false;
  } else if (values.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.';
    isValid = false;
  }

  return { errors, isValid };
};

export const useContactForm = () => {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [apiError, setApiError] = useState('');
  const [responseData, setResponseData] = useState(null);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Validate on change if already touched
    if (touched[name]) {
      const { errors: newErrors } = validate({ ...values, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  }, [values, touched]);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const { errors: newErrors } = validate(values);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  }, [values]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    // Touch all fields
    setTouched({ name: true, email: true, subject: true, message: true, category: true });
    const { errors: validationErrors, isValid } = validate(values);
    setErrors(validationErrors);
    if (!isValid) return;

    setStatus('loading');
    setApiError('');
    try {
      const data = await submitContactForm(values);
      setResponseData(data);
      setStatus('success');
      setValues(INITIAL_VALUES);
      setTouched({});
    } catch (err) {
      setApiError(err.message);
      setStatus('error');
    }
  }, [values]);

  const reset = useCallback(() => {
    setValues(INITIAL_VALUES);
    setErrors(INITIAL_ERRORS);
    setTouched({});
    setStatus('idle');
    setApiError('');
    setResponseData(null);
  }, []);

  return { values, errors, touched, status, apiError, responseData, handleChange, handleBlur, handleSubmit, reset };
};
