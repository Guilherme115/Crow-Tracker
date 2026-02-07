import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import Button from './ui/Button';
import GlitchText from './ui/GlitchText';
import { Scan, Shield, Trophy, Zap } from 'lucide-react';

interface HeroProps {
  onAnalyzeClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onAnalyzeClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax for background elements
  const yBackground = useTransform(scrollYProgress, [0, 1], [0, 300]);
  
  // Mouse Move 3D Effect Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });
  const brightness = useTransform(mouseY, [-0.5, 0.5], [1.2, 0.8]);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-white"
      onMouseMove={handleMouseMove}
    >
      {/* --- DYNAMIC BACKGROUND --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Grid Pattern */}
        <div 
            className="absolute inset-0 opacity-[0.03]" 
            style={{ 
                backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', 
                backgroundSize: '50px 50px' 
            }} 
        />
        
        {/* Moving Noise/Texture */}
        <div className="absolute inset-0 bg-noise opacity-30" />

        {/* Floating Blobs */}
        <motion.div 
            style={{ y: yBackground }}
            className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-neon/10 to-transparent rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" 
        />
        <motion.div 
            style={{ y: yBackground }}
            className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-t from-black/5 to-transparent rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* --- LEFT: TEXT CONTENT --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8 relative"
        >
          {/* Badge */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 border border-black/10 px-4 py-2 rounded-full w-fit bg-white shadow-sm backdrop-blur-md"
          >
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
             </span>
             <span className="font-mono text-xs uppercase font-bold tracking-widest text-gray-500">
               Live Meta <span className="text-black">v10.4</span> Loaded
             </span>
          </motion.div>

          {/* Headline */}
          <h1 className="font-display text-7xl md:text-8xl leading-[0.85] tracking-tighter uppercase break-words relative z-10">
            <GlitchText text="DOMINATE" /> <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-600 pb-2">
                THE ARENA
                {/* Underline Decoration */}
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute bottom-0 left-0 h-2 bg-neon -z-10 skew-x-12"
                />
            </span>
          </h1>

          <p className="font-sans text-lg md:text-xl font-medium max-w-lg text-gray-600 leading-relaxed">
            Stop guessing. Start winning. Our <span className="font-bold text-black bg-neon/30 px-1">Computer Vision AI</span> analyzes your gameplay to provide pro-level drafting and macro insights.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button onClick={onAnalyzeClick} className="shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:shadow-none transition-all">
                Analyze Profile
            </Button>
            <Button variant="outline" showIcon={false} className="hover:bg-gray-50">
                View Global Meta
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-4 mt-8 border-t border-black/5 pt-6">
             <div className="flex -space-x-4">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                    <img src={`https://picsum.photos/100/100?random=${i+50}`} alt="user" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
                 </div>
               ))}
               <div className="w-10 h-10 rounded-full border-2 border-white bg-black flex items-center justify-center text-white font-mono text-xs font-bold">
                   +5k
               </div>
             </div>
             <div className="flex flex-col">
                <span className="font-display text-xl leading-none">500,000+</span>
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Profiles Tracked</span>
             </div>
          </div>
        </motion.div>

        {/* --- RIGHT: 3D INTERACTIVE VISUALS --- */}
        <div className="relative h-[600px] flex items-center justify-center perspective-1000">
          
          {/* MAIN CARD: Player Stats */}
          <motion.div 
            style={{ 
                rotateX, 
                rotateY,
                filter: useMotionTemplate`brightness(${brightness})`,
                transformStyle: "preserve-3d"
            }}
            className="relative z-20 w-72 md:w-80 bg-deepBlack rounded-[30px] p-1 border-2 border-white/10 shadow-2xl"
          >
             <div className="bg-[#0A0A0A] rounded-[26px] h-full overflow-hidden relative">
                
                {/* Header */}
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-neon border-2 border-black overflow-hidden">
                             <img src="https://picsum.photos/100/100?random=1" className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <div className="text-white font-display uppercase text-sm">CrowMaster</div>
                            <div className="text-gray-500 font-mono text-[10px]">#9QLU82</div>
                        </div>
                    </div>
                    <Trophy size={20} className="text-neon" />
                </div>

                {/* Stats Grid */}
                <div className="p-6 grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="text-gray-400 text-[10px] font-mono uppercase mb-1">Win Rate</div>
                        <div className="text-3xl text-white font-display">68.4%</div>
                        <div className="text-neon text-[10px] font-bold mt-1">+2.4% Trend</div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="text-gray-400 text-[10px] font-mono uppercase mb-1">Rank</div>
                        <div className="text-3xl text-white font-display">L1</div>
                        <div className="text-gray-500 text-[10px] font-bold mt-1">Legendary I</div>
                    </div>
                    <div className="col-span-2 bg-neon/10 p-3 rounded-xl border border-neon/20 flex items-center justify-between">
                         <div>
                            <div className="text-neon text-[10px] font-mono uppercase mb-1">Best Brawler</div>
                            <div className="text-xl text-white font-display">CROW</div>
                         </div>
                         <Zap className="text-neon fill-neon" size={24} />
                    </div>
                </div>

                {/* Scanning Animation Overlay */}
                <motion.div 
                    animate={{ top: ['-10%', '110%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-[2px] bg-neon shadow-[0_0_20px_2px_rgba(204,255,0,0.6)] z-30 opacity-70 pointer-events-none"
                >
                    <div className="absolute right-0 -top-2 bg-neon text-black text-[8px] font-bold px-1 py-0.5 rounded-sm">
                        OCR SCANNING
                    </div>
                </motion.div>
                
                {/* Scan Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,rgba(0,0,0,0.9)_2px)] bg-[size:100%_4px] pointer-events-none opacity-20" />
             </div>
          </motion.div>

          {/* SECONDARY CARD: Map/Meta Data (Floating Behind) */}
          <motion.div 
            style={{ 
                x: useTransform(mouseX, [-0.5, 0.5], [20, -20]),
                y: useTransform(mouseY, [-0.5, 0.5], [20, -20]),
                rotate: -6,
                z: -50
            }}
            className="absolute z-10 top-20 -right-4 w-60 h-72 bg-white rounded-[24px] border-4 border-black shadow-[8px_8px_0px_0px_rgba(204,255,0,1)] flex flex-col items-center justify-center p-4"
          >
             <div className="w-full h-32 bg-gray-100 rounded-xl mb-4 overflow-hidden relative grayscale opacity-80">
                <img src="https://picsum.photos/300/200?random=Map" className="w-full h-full object-cover mix-blend-multiply" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <Scan className="text-black w-8 h-8 animate-pulse" />
                </div>
             </div>
             <div className="w-full">
                 <div className="h-2 w-2/3 bg-black rounded-full mb-2" />
                 <div className="h-2 w-1/2 bg-gray-300 rounded-full" />
                 <div className="mt-4 flex gap-2">
                    <span className="bg-neon px-2 py-0.5 text-[10px] font-bold border border-black rounded">HEIST</span>
                    <span className="bg-gray-200 px-2 py-0.5 text-[10px] font-bold border border-black rounded text-gray-500">SAFE ZONE</span>
                 </div>
             </div>
          </motion.div>

          {/* DECORATIVE ELEMENTS */}
          <motion.div 
             animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
             className="absolute top-0 left-0"
          >
              <div className="w-16 h-16 bg-neon rounded-full blur-[20px] opacity-60" />
              <Shield className="relative text-black w-12 h-12" fill="currentColor" strokeWidth={1} />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;