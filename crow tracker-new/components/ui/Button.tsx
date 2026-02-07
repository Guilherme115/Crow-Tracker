import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
  showIcon?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  showIcon = true,
  className = '',
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all duration-300 group overflow-hidden";
  
  const variants = {
    primary: "bg-neon text-deepBlack hover:bg-white hover:text-black hover:scale-105",
    secondary: "bg-deepBlack text-white hover:bg-gray-900",
    outline: "border-2 border-black text-black hover:bg-black hover:text-white"
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {showIcon && (
          <span className="bg-black/10 rounded-full p-1 group-hover:bg-white/20 transition-colors">
            <ArrowUpRight size={16} />
          </span>
        )}
      </span>
    </motion.button>
  );
};

export default Button;