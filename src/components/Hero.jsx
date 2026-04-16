import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../assets/images/hero-earbuds.png';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Subtle Background Gradients */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-blue-50/50 -z-10 blur-3xl opacity-50" />
      <div className="absolute top-0 left-0 w-1/4 h-1/3 bg-orange-50/50 -z-10 blur-3xl opacity-50" />
      
      <div className="container-custom">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-display font-medium leading-[1.1] mb-6 tracking-tight"
          >
            Stylish Wireless Earbuds
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-lg md:text-xl text-brand-gray mb-10 max-w-2xl leading-relaxed"
          >
            Experience the next level of wireless audio with our premium earbuds. 
            Your performance and style in just a click away!
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <button className="bg-brand-black text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-brand-black/90 transition-all hover:scale-105 active:scale-95">
              Discover More
            </button>
          </motion.div>
        </div>

        {/* Hero Imagery - Three Pedestals Layout */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative w-full max-w-6xl mx-auto"
        >
          <div className="relative rounded-[48px] overflow-hidden group">
            <img 
              src={heroImg} 
              alt="Earbuds Collection" 
              className="w-full h-full object-cover rounded-[48px]"
            />
            
            {/* Interactive View Badge (Match Image) */}
            <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 bg-white/30 backdrop-blur-md border border-white/40 p-3 rounded-full flex items-center gap-3 shadow-xl group-hover:scale-105 transition-transform cursor-pointer">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-black shadow-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="M20 12h2"></path><path d="M2 12h2"></path><path d="m19.07 4.93-1.41 1.41"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 19.07-1.41-1.41"></path><path d="m6.34 6.34-1.41-1.41"></path></svg>
              </div>
              <span className="text-white text-xs font-bold uppercase tracking-widest px-2">Interactive view</span>
            </div>

            {/* Price Detail Floating (Match Image) */}
            <div className="absolute top-1/4 right-[15%] hidden md:flex flex-col gap-2 scale-90">
                <div className="glass-card p-4 rounded-2xl flex items-center gap-4">
                    <div>
                        <p className="text-[10px] text-brand-black/60 font-bold uppercase tracking-widest">Price</p>
                        <p className="text-xl font-display font-bold">$119.99</p>
                    </div>
                </div>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-brand-black hover:text-white transition-colors self-end">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
