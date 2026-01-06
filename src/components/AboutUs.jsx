import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <section className="about-section">
      <div className="container about-container">
        
        
        <div className="about-images">
          <img 
            src="https://images.unsplash.com/photo-1494412574643-35d3246981d5?q=80&w=800&auto=format&fit=crop" 
            className="img-ship" 
            alt="Shipping Port" 
          />
          <div className="img-stack">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
              className="img-people" 
              alt="Business Meeting" 
            />
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop" 
              className="img-warehouse" 
              alt="Warehouse" 
            />
          </div>
        </div>

        
        <div className="about-content">
          <h2 className="about-heading">ABOUT US</h2>
          <p className="about-desc">
            24thmile is a global value chain and logistics solutions company built 
            to simplify international trade. We integrate supply chain management, 
            documentation, freight forwarding, and logistics under one inclusive 
            platform helping businesses trade smarter, faster, and with confidence.
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;