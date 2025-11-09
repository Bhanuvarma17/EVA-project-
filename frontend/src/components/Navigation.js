import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { colors } from '../theme/colors';
import './Navigation.css';

function Navigation() {
  const location = useLocation();

  return (
    <nav className="navigation" style={{ backgroundColor: colors.midnightIndigo }}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <h2>EVA Surprises</h2>
        </Link>
        <ul className="nav-menu">
          <li>
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/plans" 
              className={location.pathname === '/plans' ? 'active' : ''}
            >
              Plans
            </Link>
          </li>
          <li>
            <Link 
              to="/testimonials" 
              className={location.pathname === '/testimonials' ? 'active' : ''}
            >
              Success Stories
            </Link>
          </li>
          <li>
            <Link 
              to="/contact" 
              className={location.pathname === '/contact' ? 'active' : ''}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;

