import React from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../theme/colors';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>EVA Surprises</h1>
          <p className="hero-subtitle">Creating Unforgettable Party Experiences</p>
          <p className="hero-description">
            We specialize in planning and executing amazing surprise parties that will 
            create memories to last a lifetime. From intimate gatherings to grand celebrations, 
            we make every moment magical.
          </p>
          <div className="hero-buttons">
            <Link to="/plans" className="btn btn-primary">
              View Plans
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Get Started
            </Link>
            <Link to="/testimonials" className="btn btn-secondary">
              See Our Success Stories
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose EVA Surprises?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎉</div>
              <h3>Creative Planning</h3>
              <p>Unique and personalized party concepts tailored to your vision</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Attention to Detail</h3>
              <p>Every element carefully curated for a flawless experience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎁</div>
              <h3>Memorable Moments</h3>
              <p>Creating surprises that will be talked about for years to come</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

