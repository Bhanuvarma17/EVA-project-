import React, { useState } from 'react';
import api from '../utils/api';
import { colors } from '../theme/colors';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await api.post('/api/contact', formData);
      setStatus({ 
        type: 'success', 
        message: 'Thank you! We\'ve received your message and will get back to you soon.' 
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        guestCount: '',
        message: ''
      });
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: error.response?.data?.message || 'Something went wrong. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Let's create an amazing surprise party together!</p>
          <p className="contact-subtitle">
            Fill out the form below and we'll get back to you within 24 hours to discuss your event.
          </p>
        </div>

        <div className="contact-content">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="eventType">Event Type *</label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select event type</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="engagement">Engagement Party</option>
                  <option value="graduation">Graduation</option>
                  <option value="retirement">Retirement Party</option>
                  <option value="baby-shower">Baby Shower</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="eventDate">Event Date</label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="guestCount">Expected Guest Count</label>
                <input
                  type="number"
                  id="guestCount"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                  min="1"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Tell Us About Your Vision *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Describe your ideal surprise party, any special requests, or questions you have..."
                required
              />
            </div>

            {status.message && (
              <div className={`status-message ${status.type}`}>
                {status.message}
              </div>
            )}

            <button 
              type="submit" 
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          <div className="contact-info">
            <div className="info-card">
              <h3>Get in Touch</h3>
              <p>We're here to help you create the perfect surprise party experience.</p>
              
              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="contact-icon">📧</div>
                  <div>
                    <strong>Email</strong>
                    <p>info@evasurprises.com</p>
                  </div>
                </div>
                
                <div className="contact-detail-item">
                  <div className="contact-icon">📱</div>
                  <div>
                    <strong>Phone</strong>
                    <p>+91 6305898591</p>
                    <p>+91 9291264202</p>
                  </div>
                </div>
                
                <div className="contact-detail-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <strong>Location</strong>
                    <p>Kurnool, Andhra Pradesh, India</p>
                  </div>
                </div>
                
                <div className="contact-detail-item social-link">
                  <div className="contact-icon">📷</div>
                  <div>
                    <strong>Follow Us</strong>
                    <p>
                      <a 
                        href="https://www.instagram.com/eva_suprises?igsh=MXRzaTV1MmZ0aGxjZA==" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="instagram-link"
                      >
                        @evasurprises
                      </a>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="info-item">
                <strong>Response Time:</strong>
                <p>We typically respond within 24 hours</p>
              </div>
              <div className="info-item">
                <strong>Planning Process:</strong>
                <p>After you contact us, we'll schedule a consultation to discuss your vision in detail</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

