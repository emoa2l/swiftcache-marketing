import React from 'react';
import './Changelog.css';

function Changelog() {
  return (
    <div className="changelog-page">
      <header className="changelog-header">
        <h1>Changelog</h1>
        <p>Track our progress as we build in public</p>
      </header>

      <div className="changelog-container">
        <div className="changelog-entry">
          <div className="changelog-date">
            <span className="date-badge">Nov 12, 2024</span>
            <span className="version-badge">v0.2.0</span>
          </div>
          <div className="changelog-content">
            <h2>Marketing Site & CLI Planning</h2>
            <div className="changelog-section">
              <h3>✨ New</h3>
              <ul>
                <li>Launched marketing website at swiftcache.io</li>
                <li>Added comprehensive product roadmap</li>
                <li>CLI management features planned for Phase 2</li>
                <li>Terminal-first approach with full cache control</li>
                <li>Interactive CLI showcase on homepage</li>
              </ul>
            </div>
            <div className="changelog-section">
              <h3>📝 Documentation</h3>
              <ul>
                <li>Created detailed roadmap with success metrics</li>
                <li>Documented CLI architecture and OAuth flow</li>
                <li>Added pricing comparison table</li>
              </ul>
            </div>
            <div className="changelog-section">
              <h3>🎨 Design</h3>
              <ul>
                <li>Custom lightning + cache logo design</li>
                <li>Modern purple gradient theme</li>
                <li>Beautiful terminal mockup with animations</li>
                <li>Responsive mobile-friendly layout</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="changelog-entry">
          <div className="changelog-date">
            <span className="date-badge">Nov 10, 2024</span>
            <span className="version-badge">v0.1.0</span>
          </div>
          <div className="changelog-content">
            <h2>Initial Foundation</h2>
            <div className="changelog-section">
              <h3>🚀 Core Features</h3>
              <ul>
                <li>Redis proxy service with usage tracking</li>
                <li>Built-in rate limiting</li>
                <li>Command interception and logging</li>
                <li>API key authentication</li>
              </ul>
            </div>
            <div className="changelog-section">
              <h3>🏗️ Infrastructure</h3>
              <ul>
                <li>Node.js + TypeScript proxy implementation</li>
                <li>Connection pooling</li>
                <li>Error handling and monitoring</li>
              </ul>
            </div>
            <div className="changelog-section">
              <h3>📦 Repository Setup</h3>
              <ul>
                <li>GitHub repository created</li>
                <li>Project structure defined</li>
                <li>Architecture documentation</li>
                <li>Security guidelines established</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="changelog-upcoming">
          <div className="changelog-date">
            <span className="date-badge upcoming">Coming Soon</span>
            <span className="version-badge">v0.3.0</span>
          </div>
          <div className="changelog-content">
            <h2>Dashboard & API (In Progress)</h2>
            <div className="changelog-section">
              <h3>🎯 Planned - Q4 2024</h3>
              <ul>
                <li>Next.js dashboard with dark mode</li>
                <li>GitHub/Google OAuth authentication</li>
                <li>Project creation and management</li>
                <li>API key generation UI</li>
                <li>Real-time usage metrics</li>
                <li>Stripe billing integration</li>
              </ul>
            </div>
            <div className="changelog-section">
              <h3>🔧 API Development</h3>
              <ul>
                <li>RESTful API with Express</li>
                <li>PostgreSQL database (Supabase)</li>
                <li>User account management</li>
                <li>Usage tracking and metering</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="changelog-upcoming">
          <div className="changelog-date">
            <span className="date-badge future">Q1 2025</span>
            <span className="version-badge">v1.0.0</span>
          </div>
          <div className="changelog-content">
            <h2>CLI Magic & Auto-Regional Deployment</h2>
            <div className="changelog-section">
              <h3>🎪 CLI Package</h3>
              <ul>
                <li>@swiftcache/cli npm package</li>
                <li>Browser OAuth flow</li>
                <li>Interactive project setup</li>
                <li>Terminal-based cache management</li>
                <li>Real-time log streaming</li>
                <li>API key rotation</li>
              </ul>
            </div>
            <div className="changelog-section">
              <h3>🌍 Smart Regional Deployment</h3>
              <ul>
                <li>Auto-detect user's region on signup</li>
                <li>Deploy Redis instance in closest region</li>
                <li>On-demand regional deployment if not present</li>
                <li>Multi-region support out of the box</li>
              </ul>
            </div>
            <div className="changelog-section">
              <h3>🎉 Public Launch</h3>
              <ul>
                <li>Public beta release</li>
                <li>Documentation site</li>
                <li>Framework integration guides</li>
                <li>Product Hunt launch</li>
                <li>Developer community</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <section className="changelog-subscribe">
        <h2>Stay Updated</h2>
        <p>Get notified when we ship new features</p>
        <div className="subscribe-form">
          <input type="email" placeholder="your@email.com" />
          <button className="btn-primary">Subscribe</button>
        </div>
        <p className="subscribe-note">Or follow our progress on <a href="https://github.com/ericm/swiftcache" target="_blank" rel="noopener noreferrer">GitHub</a></p>
      </section>
    </div>
  );
}

export default Changelog;