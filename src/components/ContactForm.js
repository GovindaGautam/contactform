import React from 'react';
import { useContactForm } from '../hooks/useContactForm';
import './ContactForm.css';

const CATEGORIES = [
  { value: '', label: 'Select a category...' },
  { value: 'general', label: 'General Inquiry' },
  { value: 'support', label: 'Technical Support' },
  { value: 'billing', label: 'Billing & Payments' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'feedback', label: 'Feedback' },
];

const FieldError = ({ error }) =>
  error ? <div className="field-error"><span className="error-icon">!</span>{error}</div> : null;

const InputField = ({ label, name, type = 'text', placeholder, values, errors, touched, handleChange, handleBlur, required }) => (
  <div className="form-group mb-4">
    <label className="form-label cf-label" htmlFor={name}>
      {label} {required && <span className="required-star">*</span>}
    </label>
    <input
      id={name}
      type={type}
      name={name}
      className={`form-control cf-input ${touched[name] && errors[name] ? 'is-invalid' : touched[name] ? 'is-valid' : ''}`}
      placeholder={placeholder}
      value={values[name]}
      onChange={handleChange}
      onBlur={handleBlur}
      autoComplete={name === 'email' ? 'email' : 'off'}
    />
    <FieldError error={touched[name] && errors[name]} />
  </div>
);

const SuccessPanel = ({ data, onReset }) => (
  <div className="success-panel">
    <div className="success-icon-wrap">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="24" fill="var(--accent)" />
        <path d="M14 24l7 7 13-14" stroke="#0a0a0a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <h3 className="success-title">Message Sent!</h3>
    <p className="success-body">Your message was submitted successfully. Response ID: <strong>#{data?.id}</strong></p>
    <button className="btn cf-btn-primary mt-3" onClick={onReset}>Send Another</button>
  </div>
);

export const ContactForm = () => {
  const { values, errors, touched, status, apiError, responseData, handleChange, handleBlur, handleSubmit, reset } = useContactForm();

  if (status === 'success') return <SuccessPanel data={responseData} onReset={reset} />;

  return (
    <form onSubmit={handleSubmit} noValidate className="cf-form">
      {/* API Error Banner */}
      {status === 'error' && (
        <div className="alert cf-alert-error d-flex align-items-center gap-2 mb-4" role="alert">
          <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
            <circle cx="9" cy="9" r="9" fill="var(--error)" opacity=".15"/>
            <path d="M9 5v4M9 12v.5" stroke="var(--error)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span>{apiError}</span>
          <button type="button" className="btn-close ms-auto" onClick={() => reset()} aria-label="Close" />
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-6">
          <InputField label="Full Name" name="name" placeholder="Jane Smith"
            values={values} errors={errors} touched={touched}
            handleChange={handleChange} handleBlur={handleBlur} required />
        </div>
        <div className="col-md-6">
          <InputField label="Email Address" name="email" type="email" placeholder="jane@example.com"
            values={values} errors={errors} touched={touched}
            handleChange={handleChange} handleBlur={handleBlur} required />
        </div>
      </div>

      <div className="form-group mb-4">
        <label className="form-label cf-label" htmlFor="category">
          Category <span className="required-star">*</span>
        </label>
        <select
          id="category"
          name="category"
          className={`form-select cf-input ${touched.category && errors.category ? 'is-invalid' : touched.category ? 'is-valid' : ''}`}
          value={values.category}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          {CATEGORIES.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <FieldError error={touched.category && errors.category} />
      </div>

      <InputField label="Subject" name="subject" placeholder="Brief summary of your inquiry"
        values={values} errors={errors} touched={touched}
        handleChange={handleChange} handleBlur={handleBlur} required />

      <div className="form-group mb-4">
        <label className="form-label cf-label" htmlFor="message">
          Message <span className="required-star">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`form-control cf-input cf-textarea ${touched.message && errors.message ? 'is-invalid' : touched.message ? 'is-valid' : ''}`}
          placeholder="Write your message here (at least 20 characters)..."
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <div className="d-flex justify-content-between align-items-start">
          <FieldError error={touched.message && errors.message} />
          <small className={`char-count ms-auto ${values.message.length < 20 ? 'char-warn' : 'char-ok'}`}>
            {values.message.length} / 20 min
          </small>
        </div>
      </div>

      <div className="d-flex align-items-center gap-3 mt-2">
        <button
          type="submit"
          className="btn cf-btn-primary"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <><span className="spinner-border spinner-border-sm me-2" role="status" />Sending...</>
          ) : (
            <><span>Send Message</span><svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></>
          )}
        </button>
        <button type="button" className="btn cf-btn-ghost" onClick={reset}>Clear</button>
      </div>

      <p className="cf-note mt-4">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="me-1">
          <circle cx="6.5" cy="6.5" r="6" stroke="var(--text-muted)" />
          <path d="M6.5 6v3.5M6.5 4v.5" stroke="var(--text-muted)" strokeLinecap="round"/>
        </svg>
        This form submits to <strong>JSONPlaceholder</strong> — a public mock HTTPS API for demonstration.
      </p>
    </form>
  );
};
