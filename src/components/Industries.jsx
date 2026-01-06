import React from 'react';
import { FaCar, FaShoppingCart, FaHospital, FaIndustry, FaMicrochip, FaBolt, FaStore } from 'react-icons/fa';
import './Industries.css';

const Industries = () => {
  const industries = [
    { id: 1, icon: <FaCar />, name: "Automotive" },
    { id: 2, icon: <FaStore />, name: "Consumer & Retail" },
    { id: 3, icon: <FaShoppingCart />, name: "E-Commerce" },
    { id: 4, icon: <FaHospital />, name: "Healthcare" },
    { id: 5, icon: <FaIndustry />, name: "Industrial & Manufacturing" },
    { id: 6, icon: <FaMicrochip />, name: "Technology" },
    { id: 7, icon: <FaBolt />, name: "Energy & Utilities" },
  ];

  return (
    <section className="industries-section">
      <div className="container">
        
        
        <h2 className="section-heading">
          Industries <span className="text-blue">We Serve</span>
        </h2>
        
       
        <div className="industries-wrapper">
          {industries.map((ind) => (
            <div className="industry-box" key={ind.id}>
              <div className="ind-icon">{ind.icon}</div>
              <p>{ind.name}</p>
            </div>
          ))}
        </div>

      </div>

     
      <div className="cta-banner">
        <div className="container cta-container">
          <div className="cta-text">
            <h3>Move Your Business Forward with Confidence</h3>
            <p>Partner with 24thmile to streamline your value chain, simplify global trade, and scale faster.</p>
          </div>
          <div className="cta-buttons">
            <button className="btn-primary">Get ShipQuote</button>
            <button className="btn-outline">Contact us</button>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Industries;