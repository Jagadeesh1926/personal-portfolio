import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { personalInfo } from '../utils/data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(''); // '', 'sending', 'success', 'error'

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Retrieve Web3Forms access key from Vite env
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!accessKey) {
      // Simulate sending if no key is set yet
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1500);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const resData = await response.json();
      if (resData.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="grid-2" style={{ marginTop: '1rem', alignItems: 'stretch' }}>
          {/* Left Column: Contact info */}
          <div
            className="glass-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '2rem',
              borderLeft: '4px solid var(--accent-cyan)',
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  marginBottom: '1rem',
                  color: 'var(--text-primary)',
                }}
              >
                Let's Discuss a Project
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  fontSize: '1rem',
                  marginBottom: '2rem',
                }}
              >
                I'm open to freelance work, full-time engineering roles, or simply discussing technical challenges. Feel free to shoot me an email or fill out the form!
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      padding: '0.6rem',
                      borderRadius: '0.5rem',
                      background: 'rgba(6, 182, 212, 0.08)',
                      border: '1px solid rgba(6, 182, 212, 0.2)',
                      color: 'var(--accent-cyan)',
                      display: 'flex',
                    }}
                  >
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>EMAIL ME</h4>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      padding: '0.6rem',
                      borderRadius: '0.5rem',
                      background: 'rgba(144, 97, 249, 0.08)',
                      border: '1px solid rgba(144, 97, 249, 0.2)',
                      color: 'var(--accent-purple)',
                      display: 'flex',
                    }}
                  >
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>CALL ME</h4>
                    <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {personalInfo.phone}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      padding: '0.6rem',
                      borderRadius: '0.5rem',
                      background: 'rgba(236, 72, 153, 0.08)',
                      border: '1px solid rgba(236, 72, 153, 0.2)',
                      color: 'var(--accent-pink)',
                      display: 'flex',
                    }}
                  >
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>LOCATION</h4>
                    <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Config alert message */}
            <div
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px dashed var(--border-color)',
                borderRadius: '0.5rem',
                padding: '1rem',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}
            >
              <strong>Tip:</strong> Create a <code>.env</code> file with <code>VITE_WEB3FORMS_KEY=your_key_here</code> to hook this form up to your email instantly.
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Form Input fields */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    border: `1px solid ${errors.name ? 'var(--accent-pink)' : 'var(--border-color)'}`,
                    background: 'rgba(255, 255, 255, 0.02)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                  }}
                />
                {errors.name && <span style={{ fontSize: '0.75rem', color: 'var(--accent-pink)' }}>{errors.name}</span>}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    border: `1px solid ${errors.email ? 'var(--accent-pink)' : 'var(--border-color)'}`,
                    background: 'rgba(255, 255, 255, 0.02)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                  }}
                />
                {errors.email && <span style={{ fontSize: '0.75rem', color: 'var(--accent-pink)' }}>{errors.email}</span>}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    border: `1px solid ${errors.subject ? 'var(--accent-pink)' : 'var(--border-color)'}`,
                    background: 'rgba(255, 255, 255, 0.02)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                  }}
                />
                {errors.subject && <span style={{ fontSize: '0.75rem', color: 'var(--accent-pink)' }}>{errors.subject}</span>}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Message</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    border: `1px solid ${errors.message ? 'var(--accent-pink)' : 'var(--border-color)'}`,
                    background: 'rgba(255, 255, 255, 0.02)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                />
                {errors.message && <span style={{ fontSize: '0.75rem', color: 'var(--accent-pink)' }}>{errors.message}</span>}
              </div>

              {/* Status Alert Panels */}
              {status === 'success' && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    background: 'rgba(16, 185, 129, 0.08)',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    color: '#10b981',
                  }}
                >
                  <CheckCircle size={18} />
                  <span>Message sent successfully!</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    background: 'rgba(239, 68, 68, 0.08)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                    color: '#ef4444',
                  }}
                >
                  <AlertCircle size={18} />
                  <span>Failed to send. Please try again later.</span>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === 'sending'}
                style={{
                  width: '100%',
                  marginTop: '0.5rem',
                  opacity: status === 'sending' ? 0.7 : 1,
                  cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'sending' ? (
                  'Sending Message...'
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
