import React from 'react';
import './CompanyValues.css';



const CompanyValues = () => {
  return (
    <section className="values-section">
      <div className="container">
        
      
        <div className="stats-row">
          <div className="stat-item">
            <h2>25+</h2>
            <p>Years of Experience</p>
          </div>
          <div className="stat-divider"></div>
          
          <div className="stat-item">
            <h2>2k+</h2>
            <p>Shipments/Year</p>
          </div>
          <div className="stat-divider"></div>

          <div className="stat-item">
            <h2>99.9%</h2>
            <p>On-Time Rate</p>
          </div>
          <div className="stat-divider"></div>

          <div className="stat-item">
            <h2>20+</h2>
            <p>Enterprises Clients</p>
          </div>
        </div>

        
        <div className="values-grid">
          
          
          <div className="value-card">
            <div className="card-content">
              
              <img 
                src="https://cdn-icons-png.flaticon.com/512/3203/3203896.png" 
                alt="Vision" 
                className="value-icon"
              />
              <h3>Vision</h3>
              <p>To become a globally trusted partner in value chain & logistics solutions, enabling seamless, compliant, and sustainable global trade.</p>
            </div>
          </div>

          
          <div className="value-card">
            <div className="card-content">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/1651/1651639.png" 
                alt="Mission" 
                className="value-icon"
              />
              <h3>Mission</h3>
              <p>We deliver integrated, compliant value chain and logistics solutions powered by technology and global expertise for smarter, faster trade.</p>
            </div>
          </div>

          

          <div className="value-card">
            <div className="card-content">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/4727/4727318.png" 
                alt="Values" 
                className="value-icon"
              />
              <h3>Core Values</h3>
              <p>At 24thmile, our values guide every decision across the global value chain driven by trust, customer success, excellence, innovation, and collaboration.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CompanyValues;