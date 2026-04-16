import React from 'react';
import { motion } from 'framer-motion';
import { Headphones, Zap, Compass, Sparkles } from 'lucide-react';

const FeatureGrid = () => {
  const features = [
    {
      icon: <Headphones className="w-6 h-6" />,
      title: 'Superior Sound Quality',
      description: 'Experience crystal clear audio with deep bass and rich treble. Perfect for music, podcasts, and calls.',
      color: 'bg-[#FDEFEE]',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Cutting-Edge Technology',
      description: 'Featuring Bluetooth 5.3, noise cancellation, and long battery life for a reliable listening experience.',
      color: 'bg-[#EBF5F8]',
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: 'Unmatched Comfort and Fit',
      description: 'Customizable ear tips ensure a perfect fit. Lightweight and ergonomic design ideal for all-day wear.',
      color: 'bg-[#F9F5F1]',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Sleek and Stylish Design',
      description: 'Available in various colors and sleek designs, combining style with exceptional performance.',
      color: 'bg-[#ECF7F2]',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`${feature.color} p-10 rounded-[32px] flex flex-col items-start gap-4 transition-transform hover:scale-[1.02] cursor-default`}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-display font-semibold mt-4 mb-2">{feature.title}</h3>
              <p className="text-xs text-brand-gray leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
