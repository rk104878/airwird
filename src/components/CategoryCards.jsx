import React from 'react';
import { motion } from 'framer-motion';
import premiumImg from '../assets/images/premium.png';
import sportImg from '../assets/images/sport.png';
import everydayImg from '../assets/images/everyday.png';

const CategoryCards = () => {
  const categories = [
    {
      title: 'Premium Sound Earbuds',
      image: premiumImg,
    },
    {
      title: 'Sport Wireless Earbuds',
      image: sportImg,
    },
    {
      title: 'Everyday Use Earbuds',
      image: everydayImg,
    },
  ];

  return (
    <section id="shop" className="py-24 bg-white">
      <div className="container-custom">
        {/* Header Section */}
        <div className="flex flex-col mb-16 max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-4 border border-brand-black/10 w-fit px-3 py-1.5 rounded-full bg-white shadow-sm"
          >
            Why Choose Us?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-display font-medium leading-[1.1]"
          >
            Elevate your audio experience.
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[32px] mb-6 shadow-lg bg-gray-50 relative">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Floating Category Tag (Match Image) */}
                <div className="absolute top-6 left-6">
                    <div className="bg-white/50 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-brand-black shadow-sm">
                        {cat.title}
                    </div>
                </div>
                {/* Discover More Button (Match Image) */}
                <div className="absolute bottom-6 right-6">
                    <button className="bg-white text-brand-black px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg hover:bg-brand-black hover:text-white transition-all">
                        Discover More 
                    </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Elements (Match Image Slider Dots/Arrows) */}
        <div className="mt-16 flex items-center justify-between">
            <div className="flex gap-2">
                <div className="w-48 h-1 bg-brand-black/10 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-brand-black" />
                </div>
            </div>
            <div className="flex gap-3">
                <button className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center hover:scale-110 transition-transform">
                    ←
                </button>
                <button className="w-10 h-10 rounded-full border border-brand-black/10 flex items-center justify-center hover:bg-brand-black hover:text-white transition-all">
                    →
                </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryCards;
