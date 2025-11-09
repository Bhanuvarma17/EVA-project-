import React from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../theme/colors';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" style={{ backgroundColor: colors.midnightIndigo }}>
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>EVA Surprises</h3>
            <p>Creating unforgettable party experiences that will be remembered for a lifetime.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/plans">Plans</Link></li>
              <li><Link to="/testimonials">Success Stories</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul>
              <li>📧 info@evasurprises.com</li>
              <li>📱 +1 (555) 123-4567</li>
              <li>📍 Your City, State</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a 
                href="https://instagram.com/evasurprises" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link instagram"
                aria-label="Follow us on Instagram"
              >
                <span className="social-icon">📷</span>
                <span>@evasurprises</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} EVA Surprises. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

