import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import showcaseImg from '../assets/images/earbuds-showcase.png';

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <div className="flex flex-col mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-4 border border-brand-black/10 w-fit px-3 py-1.5 rounded-full shadow-sm bg-white">Testimonials</span>
            <h2 className="text-5xl font-display font-medium">Customer Reviews</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
            {/* Review Card */}
            <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 bg-[#F9F5F1] p-12 lg:p-16 rounded-[40px] flex flex-col justify-between"
            >
                <div className="mb-12">
                    <div className="w-16 h-16 rounded-full overflow-hidden mb-8 border-2 border-white shadow-md">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" alt="User Avatar" />
                    </div>
                    <div className="text-6xl text-brand-black/5 mb-4 font-serif leading-none italic">“</div>
                    <p className="text-2xl text-brand-black leading-relaxed italic mb-8 -mt-6">
                        "I was blown away by the sound quality and ease of use. Connecting to my devices was a breeze, and I love the touch controls. Definitely worth every penny."
                    </p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                    <div>
                        <h4 className="font-bold text-xl mb-1">Emma L.</h4>
                        <p className="text-brand-muted text-[10px] tracking-[0.2em] uppercase font-bold">Verified Buyer</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="w-12 h-12 rounded-full border border-brand-black/10 flex items-center justify-center hover:bg-white transition-all shadow-sm">
                            ←
                        </button>
                        <button className="w-12 h-12 rounded-full bg-brand-black text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                            →
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Video/Image Showcase (Right Card) */}
            <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 relative rounded-[40px] overflow-hidden group min-h-[450px]"
            >
                <img 
                    src={showcaseImg} 
                    alt="Product Video Showcase" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                    <button className="w-20 h-20 bg-white/30 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-2xl">
                        <Play size={40} fill="white" className="ml-1" />
                    </button>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
