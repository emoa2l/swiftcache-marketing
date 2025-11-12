import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="hero">
        <nav className="navbar">
          <div className="logo">SwiftCache</div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="https://docs.swiftcache.io">Docs</a>
            <a href="https://dashboard.swiftcache.io" className="btn-primary">Get Started</a>
          </div>
        </nav>
        
        <div className="hero-content">
          <h1>Lightning-Fast Redis Caching</h1>
          <p className="subtitle">
            Deploy a production-ready Redis cache in seconds. Scale effortlessly. Pay only for what you use.
          </p>
          <div className="cta-buttons">
            <a href="https://dashboard.swiftcache.io" className="btn-large btn-primary">Start Free Trial</a>
            <a href="#features" className="btn-large btn-secondary">Learn More</a>
          </div>
          <p className="hero-note">No credit card required • 14-day free trial</p>
        </div>
      </header>

      <section id="features" className="features">
        <h2>Why SwiftCache?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Blazing Fast</h3>
            <p>Sub-millisecond latency with globally distributed edge caching</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure by Default</h3>
            <p>End-to-end encryption, VPC support, and SOC 2 compliance</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Real-time Analytics</h3>
            <p>Monitor performance, track usage, and optimize your cache</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Pay As You Go</h3>
            <p>No upfront costs. Scale from zero to millions of requests</p>
          </div>
        </div>
      </section>

      <section id="pricing" className="pricing">
        <h2>Simple, Transparent Pricing</h2>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Developer</h3>
            <div className="price">$0<span>/month</span></div>
            <ul>
              <li>100MB storage</li>
              <li>1M requests/month</li>
              <li>Community support</li>
              <li>Basic analytics</li>
            </ul>
            <a href="https://dashboard.swiftcache.io" className="btn-secondary">Start Free</a>
          </div>
          <div className="pricing-card featured">
            <div className="badge">Most Popular</div>
            <h3>Pro</h3>
            <div className="price">$29<span>/month</span></div>
            <ul>
              <li>10GB storage</li>
              <li>100M requests/month</li>
              <li>Priority support</li>
              <li>Advanced analytics</li>
            </ul>
            <a href="https://dashboard.swiftcache.io" className="btn-primary">Get Started</a>
          </div>
          <div className="pricing-card">
            <h3>Enterprise</h3>
            <div className="price">Custom</div>
            <ul>
              <li>Unlimited storage</li>
              <li>Unlimited requests</li>
              <li>24/7 support</li>
              <li>Custom SLA</li>
            </ul>
            <a href="mailto:sales@swiftcache.io" className="btn-secondary">Contact Sales</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>SwiftCache</h4>
            <p>Lightning-fast Redis caching for modern applications</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="https://docs.swiftcache.io">Documentation</a>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <a href="/about">About</a>
            <a href="/blog">Blog</a>
            <a href="mailto:support@swiftcache.io">Contact</a>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/security">Security</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 SwiftCache. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
