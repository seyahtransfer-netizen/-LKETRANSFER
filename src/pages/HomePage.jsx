import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import PriceCalculator from '../components/PriceCalculator';
import Blog from '../components/Blog';
import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Features />
      <PriceCalculator />
      <Blog />
      <Contact />
    </div>
  );
};

export default HomePage;
