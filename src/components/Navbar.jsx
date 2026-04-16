import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Shop', href: '#shop' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-black flex items-center justify-center rounded-sm">
             <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className="text-xl font-display font-bold tracking-tight">ATer</span>
        </div>

        {/* Desktop Navigation - Pill Design */}
        <div className="hidden lg:flex items-center gap-8 bg-white/50 backdrop-blur-sm border border-brand-black/5 px-6 py-2.5 rounded-full shadow-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium hover:text-brand-gray transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium hover:text-brand-gray transition-colors flex items-center gap-2 border border-brand-black/10 px-5 py-2.5 rounded-full bg-white shadow-sm">
            Contact Us
            <span className="text-xs">↗</span>
          </button>
          <div className="flex items-center gap-4 ml-2">
             <User size={20} className="cursor-pointer hover:text-brand-gray" />
             <div className="relative cursor-pointer hover:text-brand-gray">
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-black text-white text-[10px] flex items-center justify-center rounded-full font-bold">2</span>
             </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-brand-black/5 overflow-hidden"
          >
            <div className="container-custom py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-brand-black/5" />
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 font-medium">
                  <User size={22} /> Profile
                </button>
                <button className="flex items-center gap-2 font-medium relative">
                  <ShoppingCart size={22} /> Cart (2)
                </button>
              </div>
              <button className="btn-primary w-full shadow-lg">Contact Us</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
