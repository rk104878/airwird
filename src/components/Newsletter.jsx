import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="py-24 md:py-40 bg-[#EBF5F8]">
      <div className="container-custom">
        <div className="bg-white rounded-[80px] p-12 md:p-32 flex flex-col items-center text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)]">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="max-w-3xl relative z-10">
                <motion.span 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="text-xs font-bold uppercase tracking-[0.4em] text-brand-muted mb-8 block"
                >
                  Newsletter
                </motion.span>
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-5xl md:text-8xl font-display font-medium mb-10 leading-[0.95]"
                >
                  Join the <br /> <span className="text-brand-gray/30">Future of Sound.</span>
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-xl text-brand-gray mb-16 max-w-xl mx-auto leading-relaxed"
                >
                    Subscribe to our newsletter to receive exclusive offers, new product launches, and audio tips from experts.
                </motion.p>
                
                <motion.form 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative flex flex-col sm:flex-row items-center bg-[#F9F9F9] rounded-[32px] md:rounded-full p-3 border border-brand-black/5 focus-within:border-brand-black/20 focus-within:shadow-xl transition-all duration-500 w-full max-w-2xl mx-auto" 
                  onSubmit={(e) => e.preventDefault()}
                >
                    <input 
                        type="email" 
                        placeholder="Enter your email address" 
                        className="bg-transparent border-none focus:ring-0 px-8 py-5 w-full outline-none text-brand-black text-lg placeholder:text-brand-gray/40"
                    />
                    <button className="bg-brand-black text-white px-10 py-5 rounded-[24px] md:rounded-full font-bold text-lg hover:bg-brand-black/90 transition-all flex items-center justify-center gap-3 w-full sm:w-auto shadow-lg hover:scale-[1.02] active:scale-95">
                        Subscribe <Send size={18} />
                    </button>
                </motion.form>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-[10px] uppercase tracking-widest text-brand-muted mt-8 opacity-60"
                >
                    No spam. Just pure inspiration. Unsubscribe anytime.
                </motion.p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
