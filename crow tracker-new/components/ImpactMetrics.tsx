import React from 'react';
import { motion } from 'framer-motion';

const metrics = [
  { label: 'Matches Analyzed', value: '50M+', description: 'Global database history' },
  { label: 'Brawlers Tracked', value: '84', description: 'Real-time balance stats' },
  { label: 'Prediction Accuracy', value: '94%', description: 'Draft win probability' },
  { label: 'Pro Teams', value: '12', description: 'Using our scrim tools' },
];

const ImpactMetrics: React.FC = () => {
  return (
    <section className="bg-white border-y-2 border-black">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={`
              relative p-12 border-b-2 md:border-b-0 border-black flex flex-col items-center text-center group overflow-hidden
              ${index !== metrics.length - 1 ? 'lg:border-r-2' : ''}
              ${index % 2 === 0 ? 'md:border-r-2 lg:border-r-2' : 'md:border-r-0 lg:border-r-2'}
              ${index === 1 ? 'lg:border-r-2' : ''} 
              ${index === 3 ? 'lg:border-r-0' : ''}
            `}
          >
            {/* Background Hover Effect */}
            <div className="absolute inset-0 bg-neon translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0" />
            
            <div className="relative z-10">
              <h3 className="font-display text-5xl md:text-6xl mb-2 text-black tracking-tighter">
                {metric.value}
              </h3>
              <p className="font-mono text-sm uppercase tracking-widest font-bold mb-2">
                {metric.label}
              </p>
              <p className="font-sans text-xs text-gray-500 group-hover:text-black/70 transition-colors">
                {metric.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ImpactMetrics;