import React from 'react';
import './Services.css';

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">What <span className="text-blue">Services</span> we offer</h2>
        <p className="section-desc">We help businesses manage sourcing, documentation, and logistics under one platform.</p>

        <div className="services-grid">
          {/* Card 1 */}
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500" alt="Value Chain" />
            <div className="card-overlay">
              <h3>Value Chain Solutions</h3>
              <button className="read-more">Read More</button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=500" alt="Import Export" />
            <div className="card-overlay">
              <h3>Import & Export Documentation</h3>
              <button className="read-more">Read More</button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=500" alt="Freight" />
            <div className="card-overlay">
              <h3>Freight Forwarding & Logistics</h3>
              <button className="read-more">Read More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;