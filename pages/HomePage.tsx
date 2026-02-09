import React from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Menu from '@/components/Menu';
import Features from '@/components/Features';
import CTA from '@/components/CTA';

const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <About />
      <Menu />
      <Features />
      <CTA />
    </main>
  );
};

export default HomePage;
