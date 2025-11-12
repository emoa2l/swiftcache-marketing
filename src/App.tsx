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
            <a href="https://dashboard.swiftcache.io" className="btn-primary">Dashboard</a>
          </div>
        </nav>
        
        <div className="hero-content">
          <h1>Redis Caching That Actually Works</h1>
          <p className="subtitle">
            Drop-in Redis proxy with automatic usage tracking and rate limiting. 
            Change your connection string. That's it.
          </p>
          <div className="code-example">
            <code>redis://your-key@proxy.swiftcache.io:6379</code>
            <span className="code-comment">// Use it like any Redis server</span>
          </div>
          <div className="cta-buttons">
            <a href="https://dashboard.swiftcache.io" className="btn-large btn-primary">Get Started Free</a>
            <a href="#features" className="btn-large btn-secondary">See How It Works</a>
          </div>
          <p className="hero-note">Free tier available • No credit card required • No SDK needed</p>
        </div>
      </header>

      <section className="value-prop">
        <div className="value-prop-content">
          <h2>The Problem with "Redis as a Service"</h2>
          <div className="comparison-grid">
            <div className="comparison-card bad">
              <h3>❌ Everyone Else</h3>
              <ul>
                <li>Complex dashboards</li>
                <li>Configuration hell</li>
                <li>Hidden costs</li>
                <li>Slow provisioning</li>
                <li>"Enterprise" paywalls</li>
              </ul>
            </div>
            <div className="comparison-card good">
              <h3>✅ SwiftCache</h3>
              <ul>
                <li>One-line deployment</li>
                <li>Zero configuration</li>
                <li>What you see is what you pay</li>
                <li>Live in 30 seconds</li>
                <li>All features, all tiers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <h2>Built for Developers Who Ship</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Instant Setup</h3>
            <p>Get your API key, update your Redis connection string. No deployment, no infrastructure.</p>
            <div className="feature-badge">30 seconds to live</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Honest Pricing</h3>
            <p>$0.10 per GB. No hidden fees. No surprise bills. Cancel anytime without talking to sales.</p>
            <div className="feature-badge">10x cheaper than alternatives</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔌</div>
            <h3>Drop-in Redis Proxy</h3>
            <p>Works with any Redis client. Built-in usage tracking and rate limiting. Zero code changes.</p>
            <div className="feature-badge">Standard Redis protocol</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Actually Fast</h3>
            <p>Optimized Redis protocol with connection pooling. Built for performance, not just promises.</p>
            <div className="feature-badge">Measured, not marketed</div>
          </div>
        </div>
      </section>

      <section className="testimonial">
        <div className="testimonial-content">
          <blockquote>
            "I spent 2 hours setting up Redis on AWS. SwiftCache took 30 seconds. 
            I'm moving everything over."
          </blockquote>
          <cite>— Every developer who tries SwiftCache</cite>
        </div>
      </section>

      <section id="pricing" className="pricing">
        <h2>Pricing That Makes Sense</h2>
        <p className="pricing-subtitle">No tiers. No surprises. Just pay for what you use.</p>
        <div className="pricing-simple">
          <div className="pricing-hero-card">
            <div className="price-big">$0.10<span>/GB</span></div>
            <p className="price-detail">That's it. Storage and bandwidth included.</p>
            <ul className="price-includes">
              <li>✓ Unlimited requests</li>
              <li>✓ Global CDN</li>
              <li>✓ Real-time analytics</li>
              <li>✓ 99.99% uptime SLA</li>
              <li>✓ 24/7 support</li>
            </ul>
            <a href="https://dashboard.swiftcache.io" className="btn-primary btn-large">Start Free</a>
            <p className="price-note">First 1GB free every month</p>
          </div>
        </div>
        <div className="pricing-comparison">
          <h3>Compare to Others</h3>
          <table>
            <tr>
              <th>Provider</th>
              <th>1GB Cache</th>
              <th>10GB Cache</th>
              <th>Setup Time</th>
            </tr>
            <tr>
              <td><strong>SwiftCache</strong></td>
              <td>$0</td>
              <td>$1/mo</td>
              <td>30 seconds</td>
            </tr>
            <tr className="competitor">
              <td>AWS ElastiCache</td>
              <td>$15/mo</td>
              <td>$150/mo</td>
              <td>15 minutes</td>
            </tr>
            <tr className="competitor">
              <td>Redis Cloud</td>
              <td>$10/mo</td>
              <td>$100/mo</td>
              <td>5 minutes</td>
            </tr>
            <tr className="competitor">
              <td>Upstash</td>
              <td>$5/mo</td>
              <td>$50/mo</td>
              <td>2 minutes</td>
            </tr>
          </table>
        </div>
      </section>

      <section className="final-cta">
        <h2>Stop Configuring. Start Shipping.</h2>
        <p>Join developers who chose simplicity over complexity.</p>
        <a href="https://dashboard.swiftcache.io" className="btn-large btn-primary">Deploy Your First Cache Now</a>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>SwiftCache</h4>
            <p>Redis caching for developers who ship</p>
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
