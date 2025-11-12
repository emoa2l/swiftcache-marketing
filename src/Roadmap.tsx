import React from 'react';
import './Roadmap.css';

function Roadmap() {
  return (
    <div className="roadmap-page">
      <header className="roadmap-header">
        <h1>Product Roadmap</h1>
        <p>Our vision for making Redis caching simple and powerful</p>
      </header>

      <div className="roadmap-container">
        <section className="roadmap-phase completed">
          <div className="phase-badge">✅ Completed</div>
          <h2>Phase 0: Foundation</h2>
          <p className="phase-description">Building the core infrastructure</p>
          <ul className="roadmap-items">
            <li className="completed">Redis proxy service with usage tracking</li>
            <li className="completed">Rate limiting and command interception</li>
            <li className="completed">Basic authentication via API keys</li>
            <li className="completed">Marketing website launch</li>
          </ul>
        </section>

        <section className="roadmap-phase in-progress">
          <div className="phase-badge">🚧 In Progress</div>
          <h2>Phase 1: MVP</h2>
          <p className="phase-description">Getting to first 100 users · ETA: 2-3 weeks</p>
          <ul className="roadmap-items">
            <li className="in-progress">User authentication (GitHub/Google OAuth)</li>
            <li className="in-progress">Dashboard with project management</li>
            <li className="in-progress">API key generation and management</li>
            <li className="in-progress">Real-time usage metrics</li>
            <li className="planned">Billing integration (Stripe)</li>
            <li className="planned">Connection pooling optimization</li>
          </ul>
        </section>

        <section className="roadmap-phase planned">
          <div className="phase-badge">📋 Planned</div>
          <h2>Phase 2: CLI Magic</h2>
          <p className="phase-description">One-line setup with full management · ETA: Q1 2025</p>
          <ul className="roadmap-items">
            <li>
              <strong>@swiftcache/cli</strong> - Terminal-first management
              <ul className="sub-items">
                <li>Browser OAuth flow</li>
                <li>Interactive project setup</li>
                <li>Cache operations (flush, get, set, delete)</li>
                <li>Real-time log streaming</li>
                <li>API key rotation</li>
                <li>Usage statistics</li>
              </ul>
            </li>
            <li>Dashboard OAuth pages for CLI auth</li>
            <li>API endpoints for CLI operations</li>
          </ul>
        </section>

        <section className="roadmap-phase future">
          <div className="phase-badge">🔮 Future</div>
          <h2>Phase 3: Scale & Polish</h2>
          <p className="phase-description">Production-ready at scale · ETA: Q2 2025</p>
          <ul className="roadmap-items">
            <li>Global edge caching</li>
            <li>Redis cluster support</li>
            <li>Grafana dashboards</li>
            <li>Sentry error tracking</li>
            <li>Comprehensive documentation</li>
            <li>Framework integrations (Next.js, Express, Django)</li>
            <li>Developer blog & content</li>
          </ul>
        </section>

        <section className="roadmap-phase future">
          <div className="phase-badge">💭 Ideas</div>
          <h2>Phase 4: Advanced Features</h2>
          <p className="phase-description">Innovation & enterprise readiness · ETA: Q3+ 2025</p>
          <ul className="roadmap-items">
            <li>Automatic cache invalidation</li>
            <li>ML-based cache warming</li>
            <li>Query pattern analysis</li>
            <li>SSO/SAML support</li>
            <li>VPC peering</li>
            <li>VS Code extension</li>
            <li>Cache debugging tools</li>
            <li>Integration marketplace</li>
          </ul>
        </section>
      </div>

      <section className="roadmap-goals">
        <h2>Success Metrics</h2>
        <div className="goals-grid">
          <div className="goal-card">
            <h3>Phase 1 Goals</h3>
            <ul>
              <li>100 signed-up users</li>
              <li>50 active projects</li>
              <li>1M+ Redis commands</li>
              <li>$500+ MRR</li>
            </ul>
          </div>
          <div className="goal-card">
            <h3>Phase 2 Goals</h3>
            <ul>
              <li>500 users</li>
              <li>200 active projects</li>
              <li>80% CLI adoption</li>
              <li>10M+ commands/month</li>
              <li>$2,000+ MRR</li>
            </ul>
          </div>
          <div className="goal-card">
            <h3>Phase 3 Goals</h3>
            <ul>
              <li>2,000+ users</li>
              <li>1,000+ projects</li>
              <li>100M+ commands/month</li>
              <li>$10,000+ MRR</li>
              <li>Break-even</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="roadmap-contribute">
        <h2>Want to Contribute?</h2>
        <p>We're open to feedback and contributions! Areas where help would be welcome:</p>
        <div className="contribute-areas">
          <span>Documentation</span>
          <span>Framework Guides</span>
          <span>Performance Testing</span>
          <span>UI/UX Design</span>
          <span>Content Writing</span>
        </div>
        <a href="mailto:eric@swiftcache.io" className="btn-primary">Get in Touch</a>
      </section>
    </div>
  );
}

export default Roadmap;