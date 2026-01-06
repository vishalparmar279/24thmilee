import React from 'react';
import { FaStar } from "react-icons/fa";
import './Testimonials.css';

const Testimonials = () => {
  const clients = [
    {
      text: "24thmile has transformed the way we manage our global logistics operations. Their end-to-end visibility, proactive support, and deep understanding of trade compliance have significantly reduced delays.",
      name: "Sachin Tawde",
      role: "Onward Systems Pvt. Ltd."
    },
    {
      text: "Efficient, transparent, and dependable. 24thmile delivers logistics solutions that keep our business moving forward. Their technology driven approach is a game changer.",
      name: "David Thompson",
      role: "Operations Head, NextGen Solutions"
    },
    {
      text: "Integrated logistics has been instrumental in optimizing our supply chain. Their commitment to precision, compliance, and customer success sets them apart.",
      name: "Vinayak Mane",
      role: "Manthan Ventures"
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-heading" style={{textAlign: 'center'}}>
          What Our <span className="text-blue">Clients</span> Say
        </h2>
        <p className="section-subheading" style={{textAlign: 'center', margin: '0 auto 50px'}}>
          Success stories from businesses we've transformed
        </p>

        <div className="testimonials-grid">
          {clients.map((client, index) => (
            <div className="client-card" key={index}>
              <div className="stars">
                {[...Array(5)].map((_, i) => <FaStar key={i} color="#FFC107"/>)}
              </div>
              <p className="client-text">"{client.text}"</p>
              <div className="client-info">
                <h4>{client.name}</h4>
                <span>{client.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;