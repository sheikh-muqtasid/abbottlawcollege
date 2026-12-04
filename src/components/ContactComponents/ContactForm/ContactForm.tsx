'use client';

import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import styles from './ContactForm.module.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus({ loading: false, success: true, error: '' });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (err) {
      setStatus({ loading: false, success: false, error: 'Something went wrong. Please try again.' });
    }
  };

  return (
    <section className={`${styles.contactForm} section`}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.header}>
            <span className={styles.tagline}>SEND A MESSAGE</span>
            <h2>Get in Touch with Us</h2>
            <p>Have questions about admissions or programs? Drop us a message and our team will get back to you within 24 hours.</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name" 
                  required 
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address" 
                  required 
                />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number" 
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Subject</label>
                <select 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="Admissions Inquiry">Admissions Inquiry</option>
                  <option value="Program Details">Program Details</option>
                  <option value="Faculty Inquiry">Faculty Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Your Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message here..." 
                rows={6} 
                required
              ></textarea>
            </div>

            {status.success && (
              <div className={styles.successMsg}>
                <CheckCircle2 size={18} />
                <span>Thank you! Your message has been sent successfully.</span>
              </div>
            )}

            {status.error && (
              <div className={styles.errorMsg}>
                <AlertCircle size={18} />
                <span>{status.error}</span>
              </div>
            )}

            <button type="submit" className={styles.submitBtn} disabled={status.loading}>
              {status.loading ? (
                <>
                  <span>Sending...</span>
                  <Loader2 size={20} className="animate-spin" />
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={20} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
