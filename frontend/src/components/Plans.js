import React from 'react';
import { Link } from 'react-router-dom';
import './Plans.css';

function Plans() {
  const plans = [
    {
      name: 'Basic',
      price: '1,999',
      features: [
        'Cake cutting in car (1/2 kg)',
        'Stranger Birthday wishes with rose',
        'Included photo & video'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: '3,499',
      features: [
        'Surprise cake cutting includes 1kg cake',
        'Stranger wishes with rose flower & fireworks',
        'Person photo in the car decor',
        'Wishing holdings car/bike & 1 reel'
      ],
      popular: true
    },
    {
      name: 'Luxury',
      price: '4,999',
      features: [
        'Surprise cake cutting includes 1kg cake',
        'Stranger wishes with rose flower & fireworks',
        'Wishing holdings car/bike & 1 reel',
        'Person photo in the car decor',
        'Surprise party in restaurant with waiters'
      ],
      popular: false
    }
  ];

  const addOns = [
    {
      name: 'Firework Guns',
      price: '500'
    },
    {
      name: 'Flower Bouquet',
      price: '400'
    },
    {
      name: 'Optional Cake (Photo Cake)',
      price: 'Custom'
    },
    {
      name: 'Music Arrangement Near Car Decor',
      price: 'Custom'
    },
    {
      name: 'Party Shots, Birthday Crown',
      price: 'Custom'
    }
  ];

  return (
    <div className="plans-page">
      <div className="plans-header">
        <h1>Surprise Planner's Packages</h1>
        <p>Choose the perfect package for your special celebration</p>
        <p className="plans-note">
          Customer requirements will be considered & added. Confirm your surprise before 1 week.
        </p>
      </div>

      <div className="plans-container">
        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`plan-card ${plan.popular ? 'popular' : ''}`}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <div className="plan-header">
                <h2>{plan.name}</h2>
                <div className="plan-price">
                  <span className="currency">₹</span>
                  <span className="amount">{plan.price}</span>
                </div>
              </div>
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="plan-button">
                Get Started
              </Link>
            </div>
          ))}
        </div>

        <div className="addons-section">
          <h2>Add-Ons</h2>
          <p className="addons-subtitle">Enhance your celebration with these additional services</p>
          <div className="addons-grid">
            {addOns.map((addon, index) => (
              <div key={index} className="addon-card">
                <h3>{addon.name}</h3>
                <div className="addon-price">
                  {addon.price === 'Custom' ? (
                    <span className="custom-price">Custom Pricing</span>
                  ) : (
                    <>
                      <span className="currency">₹</span>
                      <span className="amount">{addon.price}</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="plans-footer-note">
          <div className="note-card">
            <h3>Important Information</h3>
            <ul>
              <li>✓ Customer requirements will be considered & added</li>
              <li>✓ Please confirm your surprise booking at least 1 week in advance</li>
              <li>✓ All packages include professional photography and videography</li>
              <li>✓ Custom add-ons available upon request</li>
            </ul>
            <Link to="/contact" className="contact-link">
              Contact us to customize your package
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Plans;

