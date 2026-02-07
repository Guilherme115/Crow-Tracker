import React from 'react';
import { FEATURES } from '../constants';
import { Brain, Globe, Zap, ArrowRight, Scan, Database, LineChart } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap: Record<string, React.ReactNode> = {
  'Brain': <Scan size={32} />, // Changed to Scan for Vision AI
  'Globe': <Database size={32} />, // Database for global mesh
  'Zap': <LineChart size={32} />, // Chart for predictions
};

const Features: React.FC = () => {
  return (
    <section className="bg-deepBlack text-white py-24 relative overflow-hidden">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/20 pb-8">
          <div>
            <span className="text-neon font-mono text-sm uppercase tracking-widest mb-2 block">Why Crow Tracker?</span>
            <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tighter">Data <br />Advantage</h2>
          </div>
          <p className="max-w-md text-gray-400 font-sans text-lg pb-2">
            We combine official API data with proprietary computer vision to give you stats Supercell doesn't show.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-[#111] p-8 rounded-3xl border border-white/10 hover:border-neon/50 transition-all duration-300"
            >
              <div className="absolute top-4 right-4 text-gray-600 font-mono text-xs">0{index + 1}</div>
              
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-neon mb-6 group-hover:scale-110 transition-transform duration-300">
                {iconMap[feature.icon]}
              </div>
              
              <h3 className="font-display text-2xl uppercase mb-3 group-hover:text-neon transition-colors">{feature.title}</h3>
              <p className="text-gray-400 font-medium leading-relaxed mb-8">{feature.description}</p>
              
              <div className="flex items-center text-sm font-mono uppercase tracking-wider text-white group-hover:text-neon cursor-pointer">
                <span>See Data</span>
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;