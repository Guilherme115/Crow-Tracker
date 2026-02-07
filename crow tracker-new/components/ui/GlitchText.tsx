import React from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className = "" }) => {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <motion.span
        className="absolute top-0 left-0 -z-10 w-full text-neon opacity-0 group-hover:opacity-100 transition-opacity duration-100"
        animate={{ 
            x: [-2, 2, -1, 0],
            y: [1, -1, 0],
        }}
        transition={{ 
            repeat: Infinity, 
            duration: 0.2,
            repeatType: "mirror"
        }}
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)", transform: "translate(-2px)" }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 -z-10 w-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-100"
        animate={{ 
            x: [2, -2, 1, 0],
            y: [-1, 1, 0],
        }}
        transition={{ 
            repeat: Infinity, 
            duration: 0.2,
            repeatType: "mirror",
            delay: 0.1
        }}
        style={{ clipPath: "polygon(0 80%, 100% 20%, 100% 100%, 0 100%)", transform: "translate(2px)" }}
      >
        {text}
      </motion.span>
    </div>
  );
};

export default GlitchText;