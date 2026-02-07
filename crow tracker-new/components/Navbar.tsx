import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onLoginClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLoginClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 bg-white/80 backdrop-blur-md border-b border-black/5' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center border-2 border-neon">
              <div className="w-3 h-3 bg-neon rounded-full animate-pulse" />
            </div>
            <span className="font-display font-black text-xl tracking-tighter uppercase">Crow Tracker</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Meta', 'Tools', 'Esports'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="font-mono text-sm uppercase tracking-widest hover:text-neon transition-colors font-bold"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={onLoginClick}
              className="font-mono text-sm uppercase tracking-widest hover:text-neon transition-colors font-bold"
            >
              Login
            </button>
            <button 
              onClick={onLoginClick}
              className="bg-black text-neon px-6 py-2 rounded-full font-bold uppercase text-xs hover:bg-neon hover:text-black transition-all"
            >
              Connect ID
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black text-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {['Meta', 'Tools', 'Esports'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-3xl uppercase tracking-tighter hover:text-neon"
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={() => { setIsOpen(false); onLoginClick(); }}
                className="font-display text-3xl uppercase tracking-tighter text-neon"
              >
                Login / Join
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;