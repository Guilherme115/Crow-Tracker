import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-deepBlack text-white pt-20 pb-10 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="font-display text-6xl uppercase tracking-tighter mb-8 leading-[0.8]">
              Ready to <br />
              <span className="text-neon">Push Rank?</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                placeholder="ENTER PLAYER TAG #" 
                className="bg-transparent border-b-2 border-white/30 py-3 px-2 w-full max-w-xs focus:outline-none focus:border-neon font-mono text-sm uppercase placeholder:text-gray-600"
              />
              <button className="text-neon font-bold uppercase tracking-widest hover:text-white transition-colors text-sm">
                Track ID ->
              </button>
            </div>
          </div>
          
          <div className="flex gap-12 md:justify-end">
            <div className="flex flex-col gap-4">
              <h4 className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-2">Platform</h4>
              {['Meta', 'Tier List', 'Pro Builds', 'Maps'].map(link => (
                <a key={link} href="#" className="font-bold text-lg hover:text-neon transition-colors uppercase">{link}</a>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-2">Legal</h4>
              {['API Terms', 'Privacy', 'Fan Policy'].map(link => (
                <a key={link} href="#" className="font-bold text-lg hover:text-neon transition-colors uppercase">{link}</a>
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="font-mono text-xs text-gray-500">© 2024 CROW TRACKER. NOT AFFILIATED WITH SUPERCELL.</p>
          <div className="font-display text-[120px] md:text-[200px] leading-none text-white/5 select-none absolute bottom-[-50px] left-0 pointer-events-none w-full text-center">
            TRACKER
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;