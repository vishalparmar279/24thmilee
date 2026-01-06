import React from 'react';
import { FaLink, FaGlobeAmericas, FaClock, FaBriefcase, FaShip } from 'react-icons/fa';
import { BsStars } from "react-icons/bs"; 
import './WhyPartner.css';

const WhyPartner = () => {
  const features = [
    {
      id: 1,
      icon: <FaLink />,
      title: "Single Partner for Complete Value Chain",
      desc: "End-to-end solutions from sourcing to delivery. One partner. One seamless flow."
    },
    {
      id: 2,
      icon: <FaGlobeAmericas />,
      title: "Global Network and Local Expertise",
      desc: "Worldwide reach with strong regional support. Smooth cross-border operations."
    },
    {
      id: 3,
      icon: <FaClock />,
      title: "Transparent Pricing and Real-Time Visibility",
      desc: "Digital tools for tracking and automation. Faster, smarter logistics."
    },
    {
      id: 4,
      icon: <BsStars />,
      title: "Technology-Driven Operations",
      desc: "Experienced teams managing every shipment. Reliable and proactive support."
    },
    {
      id: 5,
      icon: <FaShip />,
      title: "Dedicated Trade and Logistics Experts",
      desc: "Clear pricing with live shipment updates. No surprises, full control."
    },
    {
      id: 6,
      icon: <FaBriefcase />,
      title: "Customized Solutions for Every Industry",
      desc: "Flexible models tailored to your needs. Built to scale with your business."
    }
  ];

  return (
    <section className="why-partner-section">
      <div className="container">
        <h2 className="section-heading">
          Why partner with <span className="text-blue">24thmile</span>?
        </h2>
        <p className="section-subheading">
          Our inclusive value chain services deliver greater efficiency and visibility.
        </p>

        <div className="features-grid">
          {features.map((item) => (
            <div className="feature-card" key={item.id}>
              <div className="icon-box">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyPartner;