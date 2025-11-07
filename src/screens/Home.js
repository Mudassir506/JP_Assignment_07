import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <div className="hero-section">
          <h1 className="hero-title">Welcome to MyApp</h1>
          <p className="hero-subtitle">
            A modern React boilerplate with all the components you need
          </p>
          
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">🚀</span>
              <h3>Fast & Modern</h3>
              <p>Built with the latest React features</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎨</span>
              <h3>Beautiful UI</h3>
              <p>Pre-built components with modern design</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📱</span>
              <h3>Responsive</h3>
              <p>Works perfectly on all devices</p>
            </div>
          </div>

          <div className="hero-buttons">
            <Link to="/signup">
              <Button variant="primary" size="large">
                Get Started
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="large">
                Login
              </Button>
            </Link>
          </div>
        </div>

        <div className="components-showcase">
          <h2>Available Components</h2>
          <div className="components-grid">
            {[
              { icon: '📝', name: 'Input Fields', desc: 'Text, email, password inputs' },
              { icon: '🔘', name: 'Buttons', desc: 'Multiple variants and sizes' },
              { icon: '📊', name: 'Tables', desc: 'Sortable and responsive tables' },
              { icon: '🔄', name: 'Switches', desc: 'Toggle switches' },
              { icon: '✓', name: 'Checkboxes', desc: 'Custom styled checkboxes' },
              { icon: '⭕', name: 'Radio Buttons', desc: 'Radio button groups' },
              { icon: '📋', name: 'Forms', desc: 'Form grids and layouts' },
              { icon: '🪟', name: 'Modals', desc: 'Popup modals and dialogs' },
              { icon: '💬', name: 'Messages', desc: 'Toast notifications' },
            ].map((component, index) => (
              <div key={index} className="component-card">
                <span className="component-icon">{component.icon}</span>
                <h4>{component.name}</h4>
                <p>{component.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

