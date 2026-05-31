import React from 'react';
import { ContactForm } from './components/ContactForm';
import './App.css';

const APP_NAME = process.env.REACT_APP_NAME || 'ContactPro';
const API_URL  = process.env.REACT_APP_API_URL || '';

function App() {
  return (
    <div className="app-shell">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-dot" />
            {APP_NAME}
          </div>
          <div className="api-badge">
            <span className="badge-dot" />
            <span>HTTPS API</span>
            <code>{API_URL}</code>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-tag">React + Bootstrap + Axios</div>
        <h1 className="hero-title">
          Get in <span className="hero-accent">Touch</span>
        </h1>
        <p className="hero-sub">
          A full-featured contact form with live validation, HTTPS API integration, and error handling.
        </p>
      </section>

      {/* Main Card */}
      <main className="main-content">
        <div className="form-card">
          <div className="form-card-header">
            <h2 className="form-card-title">Send a Message</h2>
            <p className="form-card-sub">All fields marked <span style={{color:'var(--error)'}}>*</span> are required.</p>
          </div>
          <ContactForm />
        </div>

        {/* Side info */}
        <aside className="info-panel">
          <div className="info-block">
            <div className="info-icon">🔐</div>
            <h4>Secure HTTPS</h4>
            <p>All requests use HTTPS via JSONPlaceholder's secure endpoint.</p>
          </div>
          <div className="info-block">
            <div className="info-icon">✅</div>
            <h4>Live Validation</h4>
            <p>Fields validate on blur and update in real-time as you type.</p>
          </div>
          <div className="info-block">
            <div className="info-icon">⚙️</div>
            <h4>Error Handling</h4>
            <p>Network errors, timeouts, and server errors are all handled gracefully.</p>
          </div>
          <div className="info-block env-block">
            <div className="info-icon">📄</div>
            <h4>.env Config</h4>
            <code className="env-preview">REACT_APP_API_URL<br/>REACT_APP_NAME</code>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <span>Built with React · Bootstrap · Axios · JSONPlaceholder</span>
      </footer>
    </div>
  );
}

export default App;
