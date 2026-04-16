import React from 'react';

const Footer = () => {
  // Social Icon SVGs
  const Instagram = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 1 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
  );
  
  const TwitterX = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
  );

  return (
    <footer className="bg-[#EBF5F8] pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Col */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-black flex items-center justify-center rounded-sm">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-xl font-display font-bold tracking-tight">ATer</span>
            </div>
            <p className="text-xs text-brand-gray leading-relaxed max-w-xs">
              Rotonda Gluberti, 2. Bianco<br />
              Venito, 12213 Bergamo (YG)<br />
              info@ater.com
            </p>
          </div>

          {/* Links Col 1 (Menu) */}
          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-[#111] opacity-60">Menu</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-xs font-medium text-brand-gray hover:text-brand-black transition-colors">Home</a></li>
              <li><a href="#about" className="text-xs font-medium text-brand-gray hover:text-brand-black transition-colors">About</a></li>
              <li><a href="#shop" className="text-xs font-medium text-brand-gray hover:text-brand-black transition-colors">Shop</a></li>
              <li><a href="#faq" className="text-xs font-medium text-brand-gray hover:text-brand-black transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Links Col 2 (Operational) */}
          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-[#111] opacity-60">Operational</h4>
            <ul className="flex flex-col gap-3">
              <li className="text-xs font-medium text-brand-gray">Everyday: 10:00 - 22:00</li>
              <li className="text-xs font-medium text-brand-gray">Sat - Sun: 10:00 - 21:00</li>
              <li className="mt-4">
                  <span className="block font-bold text-xs mb-1">Need a consult?</span>
                  <a href="tel:+12025550135" className="text-xs font-bold text-brand-black underline underline-offset-4">+1 (202) 555-0135</a>
              </li>
            </ul>
          </div>

          {/* Subscription Col (Newsletter) */}
          <div className="flex flex-col gap-6">
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#111] opacity-60">Subscribe to our newsletter</h4>
            <div className="relative flex flex-col gap-4">
                <div className="flex bg-white rounded-full p-1.5 shadow-sm border border-brand-black/5">
                    <input 
                        type="email" 
                        placeholder="Email" 
                        className="bg-transparent border-none focus:ring-0 px-4 py-2 w-full outline-none text-xs"
                    />
                    <button className="bg-brand-black text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-brand-black/90 transition-all">
                        Subscribe
                    </button>
                </div>
                <p className="text-[10px] text-brand-muted leading-tight opacity-80">
                    Subscribe to our email newsletter to get the first know about sales and offers.
                </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-brand-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-brand-muted italic uppercase tracking-widest">
            Copyright © ATer. All Rights Reserved.
          </p>
          <div className="flex gap-4 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Payment Icons Placeholder SVGs */}
            <div className="w-8 h-5 bg-blue-800 rounded-sm" title="Visa"></div>
            <div className="w-8 h-5 bg-red-600 rounded-sm" title="Mastercard"></div>
            <div className="w-8 h-5 bg-blue-500 rounded-sm" title="Paypal"></div>
            <div className="w-8 h-5 bg-black rounded-sm" title="Apple Pay"></div>
            <div className="w-8 h-5 bg-blue-400 rounded-sm" title="Google Pay"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
