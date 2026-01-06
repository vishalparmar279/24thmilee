import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        
        {/* Left Content */}
        <div className="hero-content">
          <h1>Inclusive Value Chain <br/> Solutions</h1>
          <p>
            End-to-end inclusive value chain management including contract 
            logistics, warehousing, transportation, sourcing, and technology-driven 
            optimization. 24thmile enables seamless movement of goods across borders.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Get ShipQuote</button>
            <button className="btn-outline">Explore Value Chain</button>
          </div>
        </div>

     
        <div className="hero-image">
           
           <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop" alt="Logistics Tech" />
        </div>

      </div>
    </section>
  );
};

export default Hero;