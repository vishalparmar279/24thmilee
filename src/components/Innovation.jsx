import React from 'react';
import { FaCheckCircle } from "react-icons/fa";
import './Innovation.css';

const Innovation = () => {
  const points = [
    { title: "B2B Connect Platform", desc: "Seamless digital ecosystem connecting suppliers, carriers, and customers." },
    { title: "e-Filing & Documentation", desc: "Automated document processing with digital signatures and secure cloud storage." },
    { title: "EXIM Automation", desc: "Streamlined export-import operations with customs automation." },
    { title: "ERP Integration Solutions", desc: "Native integrations with SAP, Oracle, Microsoft Dynamics for unified operations." }
  ];

  return (
    <section className="innovation-section">
      <div className="container innovation-container">
        
       
        <div className="innovation-image">
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" alt="Digital Logistics" />
        </div>

        
        <div className="innovation-content">
          <span className="blue-label">INNOVATION TECHNOLOGY</span>
          <h2>Digital Solutions for Modern Logistics</h2>
          
          <div className="points-list">
            {points.map((pt, index) => (
              <div className="point-item" key={index}>
                <FaCheckCircle className="check-icon" />
                <div>
                  <h4>{pt.title}</h4>
                  <p>{pt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Innovation;