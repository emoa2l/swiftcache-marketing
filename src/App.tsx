import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Roadmap from './Roadmap';
import Changelog from './Changelog';

function Home() {
  return (
    <>
      <header className="hero">
        <nav className="navbar">
          <Link to="/" className="logo">SwiftCache</Link>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <Link to="/roadmap">Roadmap</Link>
            <Link to="/changelog">Changelog</Link>
            <a href="https://docs.swiftcache.io">Docs</a>
            <a href="https://app.swiftcache.io" className="btn-primary" style={{display: 'inline-block'}}>Dashboard</a>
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
            <a href="https://app.swiftcache.io" className="btn-large btn-primary">Get Started Free</a>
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
            <h3>CLI-First Management</h3>
            <p>Full control from your terminal. Manage cache, rotate keys, view logs - no dashboard needed.</p>
            <div className="feature-badge">Terminal &gt; GUI</div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Honest Pricing</h3>
            <p>Start free. $29/month for dedicated instances. No hidden fees. No surprise bills. Cancel anytime.</p>
            <div className="feature-badge">Free tier • No credit card</div>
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
          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Multi-Region Deployment</h3>
            <p>Deploy in 6 AWS regions worldwide. Lower latency for global users. Data residency compliance built-in.</p>
            <div className="feature-badge">6 regions available</div>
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

      <section className="cli-showcase">
        <div className="cli-showcase-content">
          <h2>Manage Everything From Your Terminal</h2>
          <p className="cli-subtitle">Why open a dashboard when you can do it all from where you already work?</p>
          
          <div className="cli-demo">
            <div className="cli-window">
              <div className="cli-header">
                <span className="cli-dot red"></span>
                <span className="cli-dot yellow"></span>
                <span className="cli-dot green"></span>
                <span className="cli-title">terminal</span>
              </div>
              <div className="cli-body">
                <div className="cli-line">
                  <span className="cli-prompt">$</span> npx @swiftcache/cli init
                </div>
                <div className="cli-line output">🚀 Welcome to SwiftCache!</div>
                <div className="cli-line output">✓ Authenticated as eric@example.com</div>
                <div className="cli-line output">✓ Project created: my-app</div>
                <div className="cli-line output">✓ Configuration saved to .env.local</div>
                <div className="cli-line">&nbsp;</div>
                <div className="cli-line">
                  <span className="cli-prompt">$</span> npx @swiftcache/cli cache stats
                </div>
                <div className="cli-line output">Requests today: 1,234</div>
                <div className="cli-line output">Cache hits: 89%</div>
                <div className="cli-line output">Storage used: 234 MB</div>
                <div className="cli-line">&nbsp;</div>
                <div className="cli-line">
                  <span className="cli-prompt">$</span> npx @swiftcache/cli logs --tail
                </div>
                <div className="cli-line output">[01:15:23] GET user:123 → HIT (2ms)</div>
                <div className="cli-line output">[01:15:24] SET session:abc → OK (1ms)</div>
                <div className="cli-line cursor">▊</div>
              </div>
            </div>
            <div className="cli-features">
              <h3>Full Management Control</h3>
              <ul>
                <li><strong>cache flush</strong> - Clear cache during deployments</li>
                <li><strong>cache get/set</strong> - Debug specific keys</li>
                <li><strong>logs --tail</strong> - Watch requests in real-time</li>
                <li><strong>keys rotate</strong> - Rotate API keys instantly</li>
                <li><strong>stats</strong> - Quick usage overview</li>
                <li><strong>projects</strong> - Manage multiple projects</li>
              </ul>
              <p className="cli-note">Optional during setup. Dashboard still available if you prefer GUIs.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="pricing">
        <h2>Pricing That Makes Sense</h2>
        <p className="pricing-subtitle">Start free, scale globally</p>

        <div className="pricing-tiers">
          {/* Free Tier */}
          <div className="pricing-card">
            <h3>Free</h3>
            <div className="price">$0<span>/month</span></div>
            <p className="tier-description">Perfect for development and testing</p>
            <ul className="tier-features">
              <li>✓ Up to 50MB storage</li>
              <li>✓ 25 concurrent connections</li>
              <li>✓ 10K commands/day</li>
              <li>✓ <strong>Shared infrastructure</strong></li>
              <li>✓ <strong>Key-based isolation</strong></li>
              <li>✓ Community support</li>
              <li>✓ 1 region available</li>
            </ul>
            <a href="https://app.swiftcache.io" className="btn-secondary">Start Free</a>
          </div>

          {/* Starter Tier - POPULAR */}
          <div className="pricing-card popular">
            <div className="popular-badge">Most Popular</div>
            <h3>Starter</h3>
            <div className="price">$29<span>/month</span></div>
            <p className="tier-description">Dedicated instance, no noisy neighbors</p>
            <ul className="tier-features">
              <li>✓ Up to 256MB storage</li>
              <li>✓ 100 concurrent connections</li>
              <li>✓ 100K commands/day</li>
              <li>✓ <strong>Dedicated infrastructure</strong></li>
              <li>✓ Daily backups</li>
              <li>✓ Email support (48hr SLA)</li>
              <li>✓ Up to 3 instances</li>
              <li>✓ <strong>Multi-region support (6 regions)</strong></li>
              <li>✓ 99.9% uptime SLA</li>
            </ul>
            <a href="https://app.swiftcache.io" className="btn-primary">Get Started</a>
          </div>

          {/* Pro Tier */}
          <div className="pricing-card">
            <h3>Pro</h3>
            <div className="price">$99<span>/month</span></div>
            <p className="tier-description">For production workloads</p>
            <ul className="tier-features">
              <li>✓ Up to 2GB storage</li>
              <li>✓ 500 concurrent connections</li>
              <li>✓ 10M commands/day</li>
              <li>✓ <strong>Dedicated infrastructure</strong></li>
              <li>✓ Hourly backups</li>
              <li>✓ High availability</li>
              <li>✓ Priority support</li>
              <li>✓ Up to 10 instances</li>
              <li>✓ <strong>Multi-region support (6 regions)</strong></li>
              <li>✓ Custom domains</li>
              <li>✓ 99.99% uptime SLA</li>
            </ul>
            <a href="https://app.swiftcache.io" className="btn-secondary">Get Started</a>
          </div>
        </div>

        {/* Multi-Region Callout */}
        <div className="region-callout">
          <h3>🌍 Deploy Globally with Multi-Region Support</h3>
          <p>Available regions: US East, US West, EU West, EU Central, Asia Pacific (Singapore & Tokyo)</p>
          <p>Starter & Pro plans can deploy in multiple regions for lower latency worldwide.</p>
        </div>
      </section>

      <section className="final-cta">
        <h2>Stop Configuring. Start Shipping.</h2>
        <p>Join developers who chose simplicity over complexity.</p>
        <a href="https://app.swiftcache.io" className="btn-large btn-primary">Deploy Your First Cache Now</a>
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
            <Link to="/roadmap">Roadmap</Link>
            <Link to="/changelog">Changelog</Link>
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
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/changelog" element={<Changelog />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
