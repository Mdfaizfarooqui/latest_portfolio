import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactUIForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  const inputStyle = {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '1rem',
    padding: '1.2rem 1.5rem',
    color: '#fff',
    fontSize: '1.1rem',
    outline: 'none',
    transition: 'border-color 0.3s ease, background-color 0.3s ease',
  };

  const labelStyle = (field) => ({
    position: 'absolute',
    left: '1.5rem',
    top: formData[field] || focusedField === field ? '0.3rem' : '1.2rem',
    fontSize: formData[field] || focusedField === field ? '0.75rem' : '1.1rem',
    color: focusedField === field ? 'var(--accent-color)' : 'rgba(255,255,255,0.5)',
    transition: 'all 0.3s ease',
    pointerEvents: 'none',
  });

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="glass"
        style={{
          padding: '3rem',
          borderRadius: '2rem',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Start a project</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
          Fill out the form below and I'll get back to you within 24 hours.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Name Field */}
          <div style={{ position: 'relative' }}>
            <motion.label style={labelStyle('name')}>Full Name</motion.label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
              style={{
                ...inputStyle,
                borderColor: focusedField === 'name' ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)',
                paddingTop: '1.6rem',
                paddingBottom: '0.8rem',
              }}
              required
            />
          </div>

          {/* Email Field */}
          <div style={{ position: 'relative' }}>
            <motion.label style={labelStyle('email')}>Email Address</motion.label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              style={{
                ...inputStyle,
                borderColor: focusedField === 'email' ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)',
                paddingTop: '1.6rem',
                paddingBottom: '0.8rem',
              }}
              required
            />
          </div>

          {/* Message Field */}
          <div style={{ position: 'relative' }}>
            <motion.label style={labelStyle('message')}>Your Message</motion.label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              onFocus={() => setFocusedField('message')}
              onBlur={() => setFocusedField(null)}
              style={{
                ...inputStyle,
                borderColor: focusedField === 'message' ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)',
                minHeight: '150px',
                resize: 'none',
                paddingTop: '1.8rem',
              }}
              required
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isSubmitting}
            style={{
              marginTop: '1rem',
              padding: '1.2rem',
              borderRadius: '1rem',
              border: 'none',
              backgroundColor: submitted ? '#10b981' : 'var(--accent-color)',
              color: '#000',
              fontSize: '1.2rem',
              fontWeight: 800,
              cursor: isSubmitting ? 'wait' : 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              transition: 'background-color 0.3s ease',
            }}
          >
            {isSubmitting ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                style={{ width: '24px', height: '24px', border: '3px solid #000', borderTopColor: 'transparent', borderRadius: '50%' }}
              />
            ) : submitted ? (
              'Message Sent!'
            ) : (
              'Send Message →'
            )}
          </motion.button>

        </form>
      </motion.div>
    </div>
  );
}
