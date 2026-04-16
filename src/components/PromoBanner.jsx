import React from 'react';
import { motion } from 'framer-motion';
import promoImg from '../assets/images/promo.png';

const PromoBanner = () => {
  return (
    <section id="faq" className="py-20">
      <div className="container-custom">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative rounded-[50px] overflow-hidden aspect-[21/9] bg-[#E9DED6]"
        >
          <img 
            src={promoImg} 
            alt="30-Day Money-Back Guarantee" 
            className="w-full h-full object-cover"
          />
          {/* Transparent Dark Overlay */}
          <div className="absolute inset-0 bg-black/10" />

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-center p-12 lg:p-24 text-white">
            <h2 className="text-4xl md:text-6xl font-display font-medium max-w-xl mb-6 leading-tight">
              30-Day <br /> Money-Back <br /> Guarantee
            </h2>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <p className="text-sm md:text-base opacity-90 max-w-md leading-relaxed">
                Your satisfaction is our top priority. We offer a 30-day money-back guarantee and a one-year warranty on all our wireless earbuds. Our dedicated customer support team is here to assist you with any questions or concerns.
              </p>
              <button className="bg-white text-brand-black px-10 py-3.5 rounded-full font-bold hover:scale-105 transition-transform shadow-xl">
                Discover More
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
