import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyPartner from './components/WhyPartner';
import Industries from './components/Industries';
import Innovation from './components/Innovation';
import Sustainability from './components/Sustainability';
import AboutUs from './components/AboutUs';
import CompanyValues from './components/CompanyValues';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <WhyPartner />
      <Industries />
      <Innovation />
      <Sustainability />
      <AboutUs />
      <CompanyValues />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App;