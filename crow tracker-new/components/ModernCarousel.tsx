import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring, useVelocity } from 'framer-motion';
import { COURSES } from '../constants';
import { ArrowUpRight, MoveRight } from 'lucide-react';
import GravityBalls from './GravityBalls';

const CarouselItem: React.FC<{ course: any; index: number; x: any }> = ({ course, index, x }) => {
  return (
    <motion.div 
      className="relative flex-shrink-0 w-[300px] md:w-[400px] h-[500px] rounded-3xl overflow-hidden border-2 border-white/10 group bg-gray-900/80 backdrop-blur-sm"
      whileHover={{ scale: 1.02, zIndex: 10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Image Layer */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
          initial={{ scale: 1.2 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deepBlack via-deepBlack/50 to-transparent opacity-90" />
      </div>

      {/* Content Layer */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start">
          <span className="font-mono text-xs text-neon border border-neon px-2 py-1 rounded-full uppercase tracking-wider bg-black/50 backdrop-blur-sm">
            {course.level}
          </span>
          <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-neon group-hover:text-black transition-colors duration-300">
            <ArrowUpRight size={18} />
          </div>
        </div>

        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <div className="mb-4 overflow-hidden">
            <h3 className="font-display text-3xl uppercase leading-none text-white mb-2 transform translate-y-0 group-hover:-translate-y-1 transition-transform duration-300">
              {course.title}
            </h3>
            <div className="h-[2px] w-12 bg-neon transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </div>
          
          <p className="font-sans text-sm text-gray-400 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {course.description}
          </p>
          
          <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
            {course.tags.map((tag: string) => (
              <span key={tag} className="text-[10px] font-mono text-gray-300 uppercase tracking-widest">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Neon Glow Border on Hover */}
      <div className="absolute inset-0 border-2 border-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl" />
    </motion.div>
  );
};

const ModernCarousel: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  
  const items = [...COURSES, ...COURSES];

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  const x = useMotionValue(0);
  const xVelocity = useVelocity(x);
  
  const skew = useTransform(xVelocity, [-1000, 1000], [10, -10]);
  const scale = useTransform(xVelocity, [-1000, 1000], [0.95, 0.95]); 
  
  const skewSpring = useSpring(skew, { stiffness: 200, damping: 20 });
  const scaleSpring = useSpring(scale, { stiffness: 200, damping: 20 });

  return (
    <section className="bg-deepBlack min-h-screen py-32 overflow-hidden relative border-t border-white/10 flex flex-col justify-center">
      
      {/* Gravity Balls Background */}
      <div className="absolute inset-0 z-0 opacity-50 mix-blend-screen">
        <GravityBalls />
      </div>

      <div className="container mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-end relative z-10 pointer-events-none">
        <div className="pointer-events-auto">
           <div className="flex items-center gap-2 mb-4">
             <div className="w-2 h-2 bg-neon rounded-full animate-pulse" />
             <span className="text-neon font-mono text-xs uppercase tracking-[0.2em]">Trending Analytics</span>
           </div>
           <h2 className="font-display text-4xl md:text-5xl text-white uppercase tracking-tighter">
             Current <span className="text-transparent text-stroke-white">Meta Reports</span>
           </h2>
        </div>
        
        <div className="hidden md:flex items-center gap-2 text-gray-500 font-mono text-xs uppercase tracking-widest pointer-events-auto">
           <span>Drag to Scan</span>
           <MoveRight size={16} className="animate-pulse" />
        </div>
      </div>

      {/* The Carousel Track */}
      <motion.div 
        ref={carouselRef} 
        className="cursor-grab active:cursor-grabbing pl-6 md:pl-[max(2rem,calc((100vw-1200px)/2))] relative z-10"
        whileTap={{ cursor: "grabbing" }}
      >
        <motion.div 
          drag="x" 
          dragConstraints={{ right: 0, left: -width }}
          style={{ x, skewX: skewSpring, scale: scaleSpring }}
          className="flex gap-6 md:gap-8 w-max"
        >
          {items.map((course, index) => (
            <CarouselItem 
              key={`${course.id}-${index}`} 
              course={course} 
              index={index}
              x={x}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Decorative lines */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent -z-10" />
      <style>{`
        .text-stroke-white {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </section>
  );
};

export default ModernCarousel;