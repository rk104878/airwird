import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryCards from './components/CategoryCards';
import FeatureGrid from './components/FeatureGrid';
import PromoBanner from './components/PromoBanner';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

/**
 * Main Application Component
 * Restored to original UI based on user provided image.
 */
function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-brand-black antialiased">
      <Navbar />
      
      <main>
        <Hero />
        <CategoryCards />
        <FeatureGrid />
        <PromoBanner />
        <Testimonials />
      </main>
      
      <Footer />
      
      <ScrollToTop />
    </div>
  );
}

export default App;
